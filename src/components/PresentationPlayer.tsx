"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  PRESENTATION_CHAPTERS,
  PRESENTATION_DURATION_SECONDS,
  PRESENTATION_VIDEO,
} from "@/data/presentation";
import { formatTimecode } from "@/data/showreel";
import { fr } from "@/lib/typography";

const chapterAt = (time: number) =>
  PRESENTATION_CHAPTERS.findLastIndex((chapter) => time >= chapter.start);

// Même principe que le showreel : l'affiche d'abord, le film seulement au clic.
export function PresentationPlayer() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [startAt, setStartAt] = useState(0);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(-1);

  // Lien profond ?t=296 : on prépare le point de départ, sans lecture automatique.
  useEffect(() => {
    const t = Math.floor(Number(new URLSearchParams(window.location.search).get("t")));
    if (t > 0 && t < PRESENTATION_DURATION_SECONDS) {
      setStartAt(t);
      setCurrent(chapterAt(t));
    }
  }, []);

  const playFrom = (seconds: number) => {
    // La balise vidéo doit exister avant play(), dans le même geste : iOS l'exige pour lire avec le son.
    flushSync(() => {
      setStartAt(seconds);
      setStarted(true);
      setCurrent(chapterAt(seconds));
    });
    const video = videoRef.current;
    if (!video) return;
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) video.currentTime = seconds;
    // Lecture refusée par le navigateur : les commandes du lecteur restent à l'écran.
    video.play().catch(() => {});
    // Sur téléphone, les chapitres sont sous le film : on le ramène sous les yeux.
    frameRef.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
      <figure className="lg:col-span-8">
        <div ref={frameRef} className="scroll-my-4">
          <div className="relative aspect-video w-full bg-ink">
            {started ? (
              <video
                ref={videoRef}
                src={PRESENTATION_VIDEO.url}
                controls
                playsInline
                preload="auto"
                className="absolute inset-0 size-full bg-ink object-contain"
                onLoadedMetadata={(event) => {
                  if (startAt > 0) event.currentTarget.currentTime = startAt;
                }}
                onTimeUpdate={(event) => setCurrent(chapterAt(event.currentTarget.currentTime))}
              >
                <track kind="captions" src={PRESENTATION_VIDEO.captions} srcLang="fr" label="Français" />
              </video>
            ) : (
              // L'affiche est cliquable à la souris ; au clavier, le bandeau suffit.
              <Image
                src={PRESENTATION_VIDEO.poster}
                alt=""
                width={PRESENTATION_VIDEO.width}
                height={PRESENTATION_VIDEO.height}
                sizes="(min-width: 64rem) 58vw, 100vw"
                priority
                onClick={() => playFrom(startAt)}
                className="absolute inset-0 size-full cursor-pointer object-cover grayscale"
              />
            )}
          </div>
          {/* L'action principale de la page, en noir inversé, puis le chapitre en cours. */}
          <div className="flex min-h-16 items-center justify-between gap-4 border-t border-paper/25 bg-ink px-5 text-paper sm:px-6">
            {started ? (
              <p className="type-folio min-w-0 truncate">{fr(PRESENTATION_CHAPTERS[Math.max(current, 0)].title)}</p>
            ) : (
              <button
                type="button"
                onClick={() => playFrom(startAt)}
                className="flex items-center gap-3 py-3 font-grotesk text-[clamp(1.25rem,2.4vw,1.75rem)] leading-none font-black [font-variation-settings:'wdth'_70] hover:underline hover:decoration-2 hover:underline-offset-6 focus-visible:outline-paper"
              >
                <Play aria-hidden="true" className="size-[0.9em] fill-current" strokeWidth={0} />
                {startAt > 0 ? `Lire depuis ${formatTimecode(startAt)}` : "Lire le film"}
              </button>
            )}
            <span className="type-folio tabular shrink-0">{formatTimecode(PRESENTATION_DURATION_SECONDS)}</span>
          </div>
        </div>
        <figcaption className="type-caption mt-2.5">
          <strong className="font-bold text-ink">{fr("Image et voix créées par IA. L'histoire, elle, est vraie.")}</strong>{" "}
          {fr("Sous-titres à activer dans le lecteur, texte complet plus bas. Rien ne se télécharge avant le clic.")}
        </figcaption>
      </figure>

      <section aria-labelledby="chapitres" className="lg:col-span-4">
        <h2 id="chapitres" className="type-rubric border-t-[3px] border-ink pt-2">
          Au fil du film
        </h2>
        <ol className="mt-1">
          {PRESENTATION_CHAPTERS.map((chapter, index) => (
            <li key={chapter.start} className="border-t border-ink/40 first:border-t-0">
              <button
                type="button"
                onClick={() => playFrom(chapter.start)}
                aria-current={index === current ? "true" : undefined}
                className="group grid w-full grid-cols-[3.25rem_1fr] items-baseline gap-x-3 py-3 text-left"
              >
                <span className="type-folio tabular text-ink-soft group-aria-[current=true]:text-ink">
                  {formatTimecode(chapter.start)}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-grotesk text-lg leading-tight font-extrabold [font-variation-settings:'wdth'_84] group-aria-[current=true]:font-black">
                    <span className="pencil group-aria-[current=true]:[background-size:100%_0.42em]">
                      {fr(chapter.title)}
                    </span>
                  </span>
                  <span className="type-body text-[0.9375rem] leading-snug text-ink-soft">{fr(chapter.summary)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
