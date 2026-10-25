import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

type Shot = { src: string; alt: string; title: string; sub: string };

export function Lightbox({
  shots,
  index,
  onClose,
  onIndex,
}: {
  shots: Shot[];
  index: number | null;
  onClose: () => void;
  onIndex: (n: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % shots.length);
      if (event.key === "ArrowLeft") onIndex((index + shots.length - 1) % shots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onIndex, shots.length]);

  if (index === null) return null;
  const shot = shots[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.title} onClick={onClose}>
      <div className="lightbox-bar" onClick={(event) => event.stopPropagation()}>
        <button className="icon-btn" type="button" aria-label="Foto anterior" onClick={() => onIndex((index + shots.length - 1) % shots.length)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button className="icon-btn" type="button" aria-label="Próxima foto" onClick={() => onIndex((index + 1) % shots.length)}>
          <ChevronRight aria-hidden="true" />
        </button>
        <button className="icon-btn" type="button" aria-label="Fechar" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={shot.src} alt={shot.alt} />
        <figcaption className="caption-under">
          <strong>{shot.title}</strong>
          <span>{shot.sub}</span>
        </figcaption>
      </figure>
    </div>
  );
}
