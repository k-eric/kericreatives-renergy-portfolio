"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { renergyFilms } from "@/data/renergy-films";

export default function FilmRail() {
  const trackRef = useRef<HTMLDivElement>(null);
  const total = String(renergyFilms.length).padStart(2, "0");

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".rp-rail__card");
    const step = card ? card.offsetWidth + 24 : 400;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  }

  return (
    <div className="rp-rail">
      <div className="rp-rail__controls">
        <span>Swipe or use the arrows</span>
        <div className="rp-rail__buttons">
          <button
            type="button"
            aria-label="Previous films"
            onClick={() => scrollByCard(-1)}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next films"
            onClick={() => scrollByCard(1)}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="rp-rail__track" ref={trackRef}>
        {renergyFilms.map((film) => (
          <Link
            key={film.slug}
            href={`/work/renergy-power/${film.slug}`}
            className="rp-rail__card"
          >
            <div className="rp-rail__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={film.poster} alt={film.title} loading="lazy" />
              <div className="rp-rail__watch">
                <span>Watch film</span>
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="rp-rail__meta">
              <span>
                {film.number} / {total}
              </span>
              <span>{film.category}</span>
            </div>
            <h3 className="rp-rail__title">{film.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}