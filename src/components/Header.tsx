export function Header() {
  return (
    <header className="max-w-[1200px] mx-auto px-5 pt-[22px] pb-1.5">
      <h1 className="font-display font-bold text-[clamp(24px,4vw,34px)] leading-[1.1] tracking-tight">
        Teste a cor antes de pintar
      </h1>
      <p className="text-[var(--mute)] mt-1.5 max-w-[62ch]">
        Envie uma foto do seu ambiente, toque na parede e experimente as cores
        do catálogo. A luz e as sombras da foto são mantidas.
      </p>
    </header>
  );
}