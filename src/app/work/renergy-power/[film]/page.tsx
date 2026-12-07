import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { renergyFilms } from "@/data/renergy-films";

type Props = {
  params: Promise<{ film: string }>;
};

export function generateStaticParams() {
  return renergyFilms.map((film) => ({
    film: film.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { film: slug } = await params;
  const film = renergyFilms.find((item) => item.slug === slug);

  if (!film) return { title: "Film not found | KeriCreatives" };

  return {
    title: `${film.title} | Renergy Power — KeriCreatives`,
    description: film.story,
  };
}

export default async function RenergyFilmPage({ params }: Props) {
  const { film: slug } = await params;
  const index = renergyFilms.findIndex((item) => item.slug === slug);

  if (index === -1) notFound();

  const film = renergyFilms[index];
  const previous = renergyFilms[index - 1];
  const next = renergyFilms[index + 1];

  return (
    <main className="renergy-detail">
      <div className="renergy-detail__top">
        <Link href="/work/renergy-power">← Renergy Power case study</Link>
        <span>{film.number} / 07</span>
      </div>

      <header className="renergy-detail__heading">
        <p className="eyebrow">
          Renergy Power / November 2025 / {film.category}
        </p>
        <h1>{film.title}</h1>
        <p>{film.story}</p>
      </header>

      <div className="renergy-detail__video">
        <video controls playsInline preload="metadata" poster={film.poster}>
          <source src={film.video} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </div>

      <div className="renergy-detail__footer">
        <span>VIDEO PRODUCTION / KERICREATIVES</span>
        <Link href="/work/renergy-power">
          View complete project ↗
        </Link>
      </div>

      <nav className="renergy-detail__navigation" aria-label="Film navigation">
        {previous ? (
          <Link href={`/work/renergy-power/${previous.slug}`}>
            <span>PREVIOUS FILM</span>
            <strong>{previous.title}</strong>
          </Link>
        ) : (
          <span />
        )}

        {next && (
          <Link href={`/work/renergy-power/${next.slug}`}>
            <span>NEXT FILM</span>
            <strong>{next.title} ↗</strong>
          </Link>
        )}
      </nav>
    </main>
  );
}