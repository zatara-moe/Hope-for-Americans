/**
 * Real screenshots of a site, in a row you can swipe. No script: scroll-snap
 * does the work, and the thumbnails are plain anchor links.
 */
export function Gallery({ screens, name }: { screens: { src: string; alt: string }[]; name: string }) {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="mt-8">
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]"
        tabIndex={0}
        aria-label={`${name} screenshots`}
      >
        {screens.map((s, i) => (
          <figure
            key={s.src}
            id={`${id}-shot-${i}`}
            className="m-0 w-full flex-none snap-start overflow-hidden rounded-tile border border-hairline bg-white shadow-card"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.src}
              alt={s.alt}
              width={1600}
              height={1000}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="block aspect-[16/10] h-auto w-full object-cover object-top"
            />
            <figcaption className="px-4 py-[10px] text-sm text-ink-2">{s.alt}</figcaption>
          </figure>
        ))}
      </div>
      {screens.length > 1 && (
        <div className="mt-3 flex gap-[10px]">
          {screens.map((s, i) => (
            <a
              key={s.src}
              href={`#${id}-shot-${i}`}
              aria-label={`Screenshot ${i + 1}: ${s.alt}`}
              className="block w-24 flex-none overflow-hidden rounded-[8px] border border-hairline hover:border-navy"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" width={160} height={100} loading="lazy" className="block h-[60px] w-full object-cover object-top" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
