export function generateDemoRoomDataUrl(): string {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 520;
  const g = canvas.getContext("2d");
  if (!g) return "";

  const gr = g.createLinearGradient(0, 0, 800, 0);
  gr.addColorStop(0, "#b9b1a4");
  gr.addColorStop(0.5, "#d8d1c4");
  gr.addColorStop(1, "#bfb7aa");
  g.fillStyle = gr;
  g.fillRect(0, 0, 800, 520);

  g.fillStyle = "#ece8e0";
  g.fillRect(0, 0, 800, 50);

  g.fillStyle = "#8a6a4a";
  g.fillRect(0, 420, 800, 100);
  g.fillStyle = "#7a5c3e";
  g.fillRect(0, 420, 800, 6);

  g.fillStyle = "#fbfbfb";
  g.fillRect(90, 80, 200, 220);
  g.fillStyle = "#bfd8ee";
  g.fillRect(104, 94, 172, 192);
  g.fillStyle = "#ffffff";
  g.fillRect(188, 94, 4, 192);
  g.fillRect(104, 188, 172, 4);

  g.fillStyle = "#3b3f46";
  g.fillRect(470, 300, 260, 130);
  g.fillStyle = "#4a4f58";
  g.fillRect(470, 270, 260, 50);
  g.fillStyle = "#00000018";
  g.fillRect(470, 430, 260, 12);

  return canvas.toDataURL();
}