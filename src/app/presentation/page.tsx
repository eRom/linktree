import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Colophon } from "@/components/Colophon";
import { Folio } from "@/components/Folio";
import { PresentationPlayer } from "@/components/PresentationPlayer";
import { TrackedLink } from "@/components/TrackedLink";
import { PRESENTATION_CHAPTERS, PRESENTATION_PAGE_URL, PRESENTATION_VIDEO } from "@/data/presentation";
import { ADDRESSES, CV_URL, LINKEDIN_URL } from "@/data/profile";
import { fr } from "@/lib/typography";

const TITLE = "Faire connaissance - Romain Ecarnot | Présentation vidéo";
const DESCRIPTION =
  "Huit minutes pour faire connaissance : le parcours, l'AVC, et ce que Romain Ecarnot peut apporter à votre équipe. Image et voix créées par IA.";
const POSTER_URL = `https://www.romain-ecarnot.com${PRESENTATION_VIDEO.poster}`;

// Page à lien direct, envoyée aux recruteurs : hors moteurs, hors sitemap, hors sommaire.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: { canonical: PRESENTATION_PAGE_URL },
  openGraph: {
    type: "video.other",
    locale: "fr_FR",
    title: TITLE,
    description: DESCRIPTION,
    url: PRESENTATION_PAGE_URL,
    images: [
      {
        url: POSTER_URL,
        width: PRESENTATION_VIDEO.width,
        height: PRESENTATION_VIDEO.height,
        alt: "Première scène du film, image créée par IA",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [POSTER_URL] },
};

const NEXT_STEPS = [CV_URL, "/contact", LINKEDIN_URL].flatMap((href) =>
  ADDRESSES.filter((address) => address.href === href),
);

export default function PresentationPage() {
  return (
    <>
      <Folio />

      <main id="contenu" className="mx-auto flex w-full max-w-[88rem] flex-col gap-10 px-4 pt-8 pb-16 sm:px-8 lg:px-10 lg:pt-10">
        <header className="flex flex-col gap-5">
          <p className="type-rubric">Présentation</p>
          <h1 className="type-headline text-[clamp(2.75rem,9vw,6rem)]">Faire connaissance</h1>
          <p className="type-deck max-w-[60ch] text-[clamp(1.1875rem,1.8vw,1.5rem)]">
            {fr("Huit minutes avec Romain Ecarnot, passeur de numérique : son parcours, son AVC, et ce qu'il peut apporter à votre équipe.")}
          </p>
        </header>

        <PresentationPlayer />

        <section aria-labelledby="suite">
          <h2 id="suite" className="type-rubric border-t-[3px] border-ink pt-2">
            Et maintenant
          </h2>
          <ul className="mt-1">
            {NEXT_STEPS.map((step) => {
              const Arrow = step.external ? ArrowUpRight : ArrowRight;
              return (
                <li key={step.href} className="border-t border-ink first:border-t-0">
                  <TrackedLink
                    href={step.href}
                    external={step.external}
                    className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[12rem_1fr_auto]"
                  >
                    <span className="font-grotesk text-xl leading-tight font-extrabold [font-variation-settings:'wdth'_84]">
                      <span className="pencil">{fr(step.label)}</span>
                    </span>
                    <span className="type-body col-start-1 text-[0.9375rem] leading-snug text-ink-soft sm:col-start-2 sm:row-start-1">
                      {step.destination}
                    </span>
                    <Arrow
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="col-start-2 row-start-1 size-5 sm:col-start-3"
                    />
                  </TrackedLink>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="texte" className="mt-4">
          <h2 id="texte" className="type-rubric border-t-[3px] border-ink pt-2">
            Le texte du film
          </h2>
          {PRESENTATION_CHAPTERS.map((chapter) => (
            <article
              key={chapter.start}
              className="grid gap-x-12 gap-y-3 border-t border-ink/40 py-6 first-of-type:border-t-0 lg:grid-cols-12"
            >
              <h3 className="type-quote text-[clamp(1.5rem,2.4vw,2rem)] lg:col-span-3">{fr(chapter.title)}</h3>
              <div className="type-body newspaper-columns lg:col-span-9 lg:columns-2">
                {chapter.text.map((paragraph) => (
                  <p key={paragraph}>{fr(paragraph)}</p>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>

      <Colophon />
    </>
  );
}
