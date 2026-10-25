import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lightbox } from "@/components/lightbox";
import { GALLERY } from "@/lib/content";

export const Route = createFileRoute("/galeria")({
  component: GaleriaPage,
});

function GaleriaPage() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <main className="page">
      <div className="wrap">
        <section className="panel panel-dark">
          <div className="pad">
            <h1 className="stack-title">
              Nossa<span>galeria</span>
            </h1>
            <p className="muted">
              Exemplos ilustrativos. Cada casa ganha a própria cara: pizzaria, churrascaria, padaria ou o que você servir.
            </p>
          </div>
          <hr className="rule" />
          <div className="pad">
            <div className="gallery-grid">
              {GALLERY.map((shot, i) => (
                <button key={shot.src + shot.sub} className="shot" type="button" onClick={() => setIndex(i)}>
                  <img src={shot.src} alt={shot.alt} />
                  <span className="veil">
                    <span>
                      <strong>{shot.title}</strong>
                      <span>{shot.sub}</span>
                    </span>
                  </span>
                  <span className="caption-under">
                    {shot.title} — {shot.sub}
                  </span>
                </button>
              ))}
              <article className="tile-note">
                <h3>Sakura Express</h3>
                <p>Culinária japonesa com a mesma lógica: seções, preços e um QR só. A identidade muda; o jeito de pedir, não.</p>
              </article>
            </div>
          </div>
        </section>
      </div>
      <Lightbox shots={GALLERY} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </main>
  );
}
