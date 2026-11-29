import { MILESTONES, type MilestoneStatus } from "@/lib/milestones";
import { GOFUNDME_URL, homeCopy } from "@/lib/home-copy";

const STATUS_LABEL: Record<MilestoneStatus, string> = {
  done: "Done",
  current: "Now",
  upcoming: "Next",
};

const heroImageSrc = `${import.meta.env.BASE_URL}konbini-hero.jpg`;

export function Milestones() {
  return (
    <section id="milestones" className="border-b-2 border-border">
      {/* Band 1 — sky header */}
      <div className="bg-poster-sky px-5 pb-6 pt-10 text-white md:px-10 md:pb-8 md:pt-14">
        <h1 className="font-display text-5xl leading-[0.9] md:text-8xl">Open Bench</h1>
        <p className="mt-3 text-lg font-bold md:text-2xl">{homeCopy.heroTagline}</p>
      </div>

      {/* Band 2 — storefront illustration */}
      <div className="bg-poster-sky">
        <img
          src={heroImageSrc}
          alt="Pixel-art storefront with adubsqz sign"
          className="block h-auto w-full"
          width={1472}
          height={1000}
        />
      </div>

      {/* Band 3 — intro, CTAs, milestones */}
      <div className="relative bg-white px-5 py-8 text-poster-ink md:px-10 md:py-12">
        <div className="mx-auto max-w-2xl text-sm leading-relaxed md:text-base">
          <p>{homeCopy.heroBody}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={GOFUNDME_URL}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-poster-ink bg-primary px-5 py-2.5 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              {homeCopy.gofundmeLabel}
            </a>
            <a
              href="#ledger"
              className="border-2 border-poster-ink bg-white px-5 py-2.5 font-bold text-poster-ink transition-transform hover:-translate-y-0.5"
            >
              {homeCopy.ledgerLabel}
            </a>
            <a
              href="#spaces"
              className="border-2 border-poster-ink bg-white px-5 py-2.5 font-bold text-poster-ink transition-transform hover:-translate-y-0.5"
            >
              {homeCopy.suggestLabel}
            </a>
          </div>
        </div>

        <div className="mt-10 flex gap-6 md:gap-10">
          <p
            className="font-display shrink-0 self-stretch text-4xl font-bold tracking-wide md:text-6xl"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            MILESTONES
          </p>

          <ol className="min-w-0 flex-1 space-y-5">
            {MILESTONES.map((m, index) => (
              <li
                key={m.id}
                className={
                  m.status === "current"
                    ? "border-l-4 border-poster-ink pl-4"
                    : "border-l-4 border-transparent pl-4"
                }
              >
                <div className="flex flex-wrap items-baseline gap-3 text-xs uppercase tracking-widest">
                  <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
                  <span>{STATUS_LABEL[m.status]}</span>
                </div>
                <h2 className="mt-1 text-lg font-bold md:text-xl">{m.title}</h2>
                <p className="mt-1 text-sm opacity-90 md:text-base">{m.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-8 text-right font-mono text-sm">01</p>
      </div>
    </section>
  );
}
