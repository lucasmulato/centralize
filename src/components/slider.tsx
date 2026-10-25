import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SLIDES } from "@/lib/content";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      setIndex((n) => (n + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      className="slider"
      aria-roledescription="carrossel"
      aria-label="Destaques do CARDAPIFY"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <img src={slide.src} alt={slide.alt} />
      <div className="dots">
        {SLIDES.map((item, i) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Slide ${i + 1}: ${item.title}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <div className="slider-nav">
        <button type="button" aria-label="Slide anterior" onClick={() => setIndex((n) => (n + SLIDES.length - 1) % SLIDES.length)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label="Próximo slide" onClick={() => setIndex((n) => (n + 1) % SLIDES.length)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="slide-copy">
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
      </div>
    </section>
  );
}
