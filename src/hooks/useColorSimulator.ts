// Estado da imagem, máscara, zoom, undo/modo

import { useState, useRef, useCallback, useEffect } from "react";
import { PaintColor, ToolMode } from "@/types/simulator";
import { applyFloodFillMask, buildTintedLayer } from "@/utils/floodFill";
import { hexToRgb } from "@/utils/color";
import { generateDemoRoomDataUrl } from "@/utils/demoRoom";

export function useColorSimulator(selectedColor: PaintColor | null) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const originalDataRef = useRef<ImageData | null>(null);
  const maskRef = useRef<Uint8Array | null>(null);

  const [hasImage, setHasImage] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mode, setMode] = useState<ToolMode>("add");
  const [tolerance, setTolerance] = useState(40);
  const [alpha, setAlpha] = useState(92);
  const [showOriginal, setShowOriginal] = useState(false);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const orig = originalDataRef.current;
    const mask = maskRef.current;
    if (!canvas || !orig) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.putImageData(orig, 0, 0);

    if (showOriginal || !selectedColor || !mask) return;

    const rgb = hexToRgb(selectedColor.hex);
    const tintedPixels = buildTintedLayer(
      orig.data,
      mask,
      orig.width,
      orig.height,
      rgb,
      alpha
    );

    if (!tintedPixels) return;

    const layer = ctx.createImageData(orig.width, orig.height);
    layer.data.set(tintedPixels);

    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = orig.width;
    tempCanvas.height = orig.height;
    tempCanvas.getContext("2d")?.putImageData(layer, 0, 0);

    ctx.filter = "blur(0.7px)";
    ctx.drawImage(tempCanvas, 0, 0);
    ctx.filter = "none";
  }, [selectedColor, alpha, showOriginal]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const loadImage = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scale = Math.min(1, 900 / img.width);
    const width = Math.round(img.width * scale);
    const height = Math.round(img.height * scale);

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(img, 0, 0, width, height);
    originalDataRef.current = ctx.getImageData(0, 0, width, height);
    maskRef.current = new Uint8Array(width * height);

    setDimensions({ width, height });
    setHasImage(true);
  }, []);

  const handleFileChange = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const img = new Image();
      img.onload = () => {
        loadImage(img);
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(file);
    },
    [loadImage]
  );

  const loadDemoRoom = useCallback(() => {
    const img = new Image();
    img.onload = () => loadImage(img);
    img.src = generateDemoRoomDataUrl();
  }, [loadImage]);

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      const orig = originalDataRef.current;
      const mask = maskRef.current;
      if (!canvas || !orig || !mask) return;

      const rect = canvas.getBoundingClientRect();
      const x = Math.floor(((e.clientX - rect.left) * dimensions.width) / rect.width);
      const y = Math.floor(((e.clientY - rect.top) * dimensions.height) / rect.height);

      maskRef.current = applyFloodFillMask(
        orig.data,
        mask,
        dimensions.width,
        dimensions.height,
        x,
        y,
        tolerance,
        mode === "add" ? 1 : 0
      );

      renderCanvas();
    },
    [dimensions, tolerance, mode, renderCanvas]
  );

  const clearSelection = useCallback(() => {
    if (maskRef.current) {
      maskRef.current.fill(0);
      renderCanvas();
    }
  }, [renderCanvas]);

  const downloadImage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "simulacao-cor.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, []);

  return {
    canvasRef,
    hasImage,
    mode,
    setMode,
    tolerance,
    setTolerance,
    alpha,
    setAlpha,
    setShowOriginal,
    handleFileChange,
    loadDemoRoom,
    handleCanvasClick,
    clearSelection,
    downloadImage,
  };
}