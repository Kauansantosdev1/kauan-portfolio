import { useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn";
import poster from "./kauan.webp";

type Connection = { saveData?: boolean };

/**
 * Personagem do topo. A imagem parada vem no HTML e aparece na hora; o 3D (cerca de 820 KB) entra por cima
 * quando termina de carregar. Com "reduzir movimento", economia de dados ou sem WebGL, fica só a imagem.
 */
export default function HeroPortrait({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const saveData = (navigator as Navigator & { connection?: Connection }).connection?.saveData;
    if (!canvas || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;
    const load = async () => {
      try {
        const { startPortrait } = await import("./portrait");
        if (cancelled) return;
        stop = await startPortrait(canvas);
        if (cancelled) stop();
        else setReady(true);
      } catch {
        // Sem suporte ou sem conexão: a imagem parada continua no lugar.
      }
    };
    // Espera a página terminar de abrir, para o 3D não disputar a conexão com o texto e as fontes.
    if (document.readyState === "complete") void load();
    else window.addEventListener("load", load, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", load);
      stop?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className={cn("aspect-[1.15]", className)}>
      <img
        src={poster}
        alt=""
        width={1380}
        height={1200}
        decoding="async"
        draggable={false}
        {...{ fetchpriority: "high" }}
        className={cn("absolute inset-0 h-full w-full transition-opacity duration-300", ready && "opacity-0 delay-200")}
      />
      <canvas
        ref={canvasRef}
        className={cn(
          "absolute inset-0 h-full w-full touch-pan-y transition-opacity duration-300",
          ready ? "pointer-events-auto cursor-grab opacity-100 active:cursor-grabbing" : "opacity-0",
        )}
      />
    </div>
  );
}
