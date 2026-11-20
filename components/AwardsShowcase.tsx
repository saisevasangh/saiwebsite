"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Trophy, X, ZoomIn } from "lucide-react";
import { AWARDS, MOMENTS, img } from "@/lib/awards";
import { rv } from "@/lib/reveal";

type Slide = { src: string; title: string; sub?: string };

const awardSlides: Slide[] = AWARDS.map((a) => ({
  src: img(a.file),
  title: a.title,
  sub: [a.by, a.year].filter(Boolean).join(" · "),
}));
const momentSlides: Slide[] = MOMENTS.map((m) => ({ src: img(m.file), title: m.caption }));

/* eslint-disable @next/next/no-img-element */
function Lightbox({ slides, index, onClose, onStep }: { slides: Slide[]; index: number; onClose: () => void; onStep: (d: 1 | -1) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  const s = slides[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={s.title} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" aria-label="Close" onClick={onClose}>
        <X size={22} />
      </button>
      <button type="button" className="lightbox__btn lightbox__prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onStep(-1); }}>
        <ChevronLeft size={26} />
      </button>
      <button type="button" className="lightbox__btn lightbox__next" aria-label="Next" onClick={(e) => { e.stopPropagation(); onStep(1); }}>
        <ChevronRight size={26} />
      </button>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={s.src} alt={s.title} className="lightbox__img" />
        <figcaption>
          {s.title}
          {s.sub ? ` — ${s.sub}` : ""}
        </figcaption>
      </figure>
    </div>
  );
}

export default function AwardsShowcase() {
  const [open, setOpen] = useState<{ set: "awards" | "moments"; i: number } | null>(null);
  const slides = open?.set === "awards" ? awardSlides : momentSlides;
  const step = useCallback(
    (d: 1 | -1) => setOpen((o) => (o ? { ...o, i: (o.i + d + (o.set === "awards" ? awardSlides : momentSlides).length) % (o.set === "awards" ? awardSlides : momentSlides).length } : o)),
    [],
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <section className="section aw">
        <div className="container">
          <div className="sec-head sec-head--center" {...rv("up")}>
            <Trophy size={26} className="sec-head__icon" aria-hidden="true" />
            <p className="eyebrow eyebrow--orange">Honours &amp; Accolades</p>
            <h2 className="h2 serif">Recognised for the work we do</h2>
            <p className="body">
              Every trophy and certificate belongs to the girls, teachers, volunteers and supporters who make Sai Seva Sangh what it is.
            </p>
          </div>

          <ul className="aw__grid">
            {AWARDS.map((a, i) => (
              <li key={a.file} className="aw-card" {...rv("up", i)}>
                <button type="button" className="aw-card__media" onClick={() => setOpen({ set: "awards", i })} aria-label={`View ${a.title}`}>
                  <img src={img(a.file)} alt={`${a.title}${a.by ? ` — ${a.by}` : ""}`} loading="lazy" />
                  <span className="aw-card__zoom" aria-hidden="true"><ZoomIn size={18} /></span>
                  {a.year && <span className="aw-card__year">{a.year}</span>}
                </button>
                <div className="aw-card__body">
                  <h3 className="aw-card__title serif">{a.title}</h3>
                  {a.by && <p className="aw-card__by">{a.by}</p>}
                  {a.to && <p className="aw-card__to">{a.to}</p>}
                  {a.note && <p className="aw-card__note">{a.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section aw aw--tint">
        <div className="container">
          <div className="sec-head sec-head--center" {...rv("up")}>
            <p className="eyebrow eyebrow--orange">On Stage</p>
            <h2 className="h2 serif">Moments from the ceremony</h2>
          </div>
          <ul className="aw__moments">
            {MOMENTS.map((m, i) => (
              <li key={m.file} {...rv("zoom", i % 4)}>
                <button type="button" className="aw-moment" onClick={() => setOpen({ set: "moments", i })} aria-label={`Open photo: ${m.caption}`}>
                  <img src={img(m.file)} alt={m.caption} loading="lazy" />
                  <span className="aw-moment__cap">{m.caption}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {open && <Lightbox slides={slides} index={open.i} onClose={close} onStep={step} />}
    </>
  );
}
