import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { SiteIcon } from "@/components/SiteIcon";
import { Wordmark } from "@/components/Wordmark";
import { JsonLd } from "@/components/JsonLd";
import { getTool } from "@/data/tools";
import { SITE_NAME, SITE_URL } from "@/data/site";

/**
 * The Spanish front door. Four of the websites have a full Spanish edition,
 * and search engines could not find them from the hub. This page lists only
 * those four, in Spanish, with one line each, and says plainly which sites
 * are English only. Short on purpose: no Spanish-speaking reviewer is on the
 * team, so every sentence here was kept simple enough to check twice.
 */

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME}: sitios gratuitos en español` },
  description:
    "Sitios gratuitos en español: historias bíblicas para niños, el Catecismo Menor, respuestas para mamás y guías para familias neurodivergentes. Sin anuncios.",
  alternates: {
    canonical: "/es",
    languages: { "en-US": "/", es: "/es" },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME}: sitios gratuitos en español`,
    description:
      "Sitios gratuitos en español: historias bíblicas para niños, el Catecismo Menor, respuestas para mamás y guías para familias neurodivergentes. Sin anuncios.",
    url: "/es",
    locale: "es_US",
  },
};

const ES = [
  {
    slug: "fable-pixels",
    url: "fablepixels.com/es",
    kind: "Niños de 4 a 12 años",
    line: "Historias bíblicas interactivas. Tu hijo decide qué haría y luego escucha lo que pasó de verdad. Se leen en voz alta.",
    first: "Elige una historia y deja que tu hijo tome la primera decisión.",
  },
  {
    slug: "luthers-world",
    url: "luthersworld.com/es",
    kind: "Aprender",
    line: "Lecciones sencillas sobre el Credo, el Padrenuestro y el Catecismo Menor, desde la tradición luterana. Toca cualquier palabra y se explica sola.",
    first: "Elige una lección. Toca cualquier palabra que no conozcas.",
  },
  {
    slug: "mama-shepherd",
    url: "mamashepherd.com/es",
    kind: "Mamás",
    line: "Respuestas claras para las horas difíciles, desde el embarazo hasta la edad escolar, con ayuda cerca de ti y un versículo para el momento que lo necesites.",
    first: "Elige la edad de tu hijo y luego tu pregunta.",
  },
  {
    slug: "moex",
    url: "ilovemoe.com/es",
    kind: "Familias y adultos",
    line: "Guías gratis para padres de niños neurodivergentes y para adultos autistas. Escrito pensando en familias mexicoamericanas.",
    first: "Elige tu puerta: para tu hijo o para ti.",
  },
  {
    slug: "road-trip-games",
    url: "ilovemoe.com/es/viaje",
    kind: "Para el viaje",
    line: "Juegos clásicos de carretera en una sola tableta: lotería de viaje, el juego de las placas, ¿qué prefieres? y más. Sin anuncios, sin cuenta, y funcionan sin señal.",
    first: "Ábrelo una vez con Wi-Fi y luego pasa la tableta al asiento de atrás.",
  },
] as const;

export default function SpanishHome() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} en español`,
    inLanguage: "es",
    itemListElement: ES.map((e, i) => {
      const t = getTool(e.slug);
      return {
        "@type": "ListItem",
        position: i + 1,
        url: `https://${e.url}`,
        name: t ? t.name + (t.wordmarkX ? "x" : "") : e.slug,
      };
    }),
  };

  return (
    <div className="min-h-screen bg-sand" lang="es">
      <JsonLd data={[itemList]} />
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] pb-24 pt-10 sm:pt-14">
        <p className="mb-[10px] text-sm font-semibold text-label">En español</p>
        <h1 className="mb-[12px] max-w-[20ch] text-[1.882rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.353rem]">
          Sitios gratuitos, en español.
        </h1>
        <p className="mb-8 max-w-[58ch] text-base leading-[1.75] text-ink-2 sm:text-lg">
          Cuatro de nuestros sitios están completos en español. Son gratis, sin anuncios y sin cuenta. Cada uno se abre en una pestaña nueva, así que puedes volver aquí cuando quieras.
        </p>

        <ul className="divide-y divide-hairline overflow-hidden rounded-tile border border-hairline bg-white shadow-card">
          {ES.map((e) => {
            const tool = getTool(e.slug);
            if (!tool) return null;
            return (
              <li key={e.slug} className="grid gap-4 p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_16rem] md:items-start md:gap-8">
                <div className="min-w-0">
                  <span className="mb-2 inline-block rounded-chip bg-brand-tint px-2 py-[3px] text-sm font-semibold text-brand-deep">
                    {e.kind}
                  </span>
                  <h2 className="mb-2 flex items-center gap-4 text-[1.4rem] font-bold leading-tight text-ink">
                    <SiteIcon tool={tool} size={48} />
                    <span className="min-w-0">
                      <Wordmark tool={tool} />
                    </span>
                  </h2>
                  <p className="max-w-[60ch] text-base leading-relaxed text-ink-2">{e.line}</p>
                  <p className="mt-3 rounded-lg bg-brand-tint px-3 py-2 text-sm leading-snug text-ink">
                    <span className="font-bold">Primer paso:</span> {e.first}
                  </p>
                </div>
                <a
                  href={`https://${e.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy px-5 py-2 text-center text-base font-semibold text-white shadow-cta hover:bg-navy-deep"
                >
                  <span>
                    Abrir <Wordmark tool={tool} onDark />
                  </span>
                  <Icon name="arrow" className="h-4 w-4" />
                  <span className="sr-only">(se abre en una pestaña nueva)</span>
                </a>
              </li>
            );
          })}
        </ul>

        <h2 className="mb-2 mt-10 text-2xl font-bold text-ink">Los demás sitios</h2>
        <p className="max-w-[58ch] text-base leading-[1.75] text-ink-2 sm:text-lg">
          Free Scripture, Digital Lutheran Church, Shepherd Flagstaff, Free Constitution, Numbers World y Sherwood Digital están solo en inglés por ahora. Puedes verlos todos en la{" "}
          <Link href="/" className="font-semibold text-navy-deep underline underline-offset-2">
            página principal
          </Link>
          .
        </p>

        <h2 className="mb-2 mt-10 text-2xl font-bold text-ink">Sobre las traducciones</h2>
        <p className="max-w-[58ch] text-base leading-[1.75] text-ink-2 sm:text-lg">
          Las traducciones las hizo el mismo equipo pequeño de voluntarios que construye los sitios, con varias revisiones independientes. No hay un revisor profesional detrás, así que si encuentras un error, nos gustaría saberlo.
        </p>

        <p className="mt-10 text-[0.765rem] text-ink-3">
          <Link href="/" className="font-semibold text-ink-2 hover:text-ink">
            English
          </Link>
          <span aria-hidden="true"> · </span>
          <span lang="en">{SITE_URL.replace("https://", "")}</span>
        </p>
      </main>

      <Footer />
    </div>
  );
}
