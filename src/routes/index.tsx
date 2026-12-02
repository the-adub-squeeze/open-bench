import { createFileRoute } from "@tanstack/react-router";
import { Milestones } from "@/components/milestones";
import { BENEFITS_DISCLAIMER, PARTNERSHIP_BENEFITS, SIDE_LABEL } from "@/lib/benefits";
import { homeCopy } from "@/lib/home-copy";
import { PARTNER_ORGS } from "@/lib/partners";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homeCopy.metaTitle },
      { name: "description", content: homeCopy.metaDescription },
      { property: "og:title", content: homeCopy.ogTitle },
      { property: "og:description", content: homeCopy.ogDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Milestones />
      <Benefits />
      <Partners />
      <AfterOpening />
      <footer className="border-t-2 border-border px-5 py-8 text-center text-sm text-muted-foreground">
        {homeCopy.footer}
      </footer>
    </main>
  );
}

function Benefits() {
  return (
    <section id="benefits" className="border-b-2 border-border px-5 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-5xl">{homeCopy.benefitsTitle}</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">{homeCopy.benefitsLead}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PARTNERSHIP_BENEFITS.map((b) => (
            <article key={b.id} className="block-card p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {SIDE_LABEL[b.side]} · {b.scope}
              </p>
              <h3 className="mt-2 text-xl">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground md:text-base">{b.detail}</p>
              <a
                href={b.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-poster-ink underline"
              >
                {b.sourceLabel}
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">{BENEFITS_DISCLAIMER}</p>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" className="border-b-2 border-border bg-secondary px-5 py-14 text-secondary-foreground">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-5xl">{homeCopy.partnersTitle}</h2>
        <p className="mt-4 max-w-2xl opacity-80">{homeCopy.partnersLead}</p>

        <ul className="mt-8 space-y-4">
          {PARTNER_ORGS.map((org) => (
            <li
              key={org.id}
              className="border-2 border-secondary-foreground/30 bg-secondary/40 p-5 md:flex md:items-start md:justify-between md:gap-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl">{org.name}</h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    {homeCopy.outreachBadge}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest opacity-70">
                  {org.city}
                  {org.ein ? ` · EIN ${org.ein}` : ""}
                  {` · ${org.focus}`}
                </p>
                <p className="mt-2 text-sm opacity-90 md:text-base">{org.whyFit}</p>
              </div>
              <a
                href={org.website}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block shrink-0 border-2 border-secondary-foreground/40 px-4 py-2 text-sm font-bold underline md:mt-0"
              >
                Website
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AfterOpening() {
  const items = [
    [
      "Bring your tools",
      "Saws, sewing machines, soldering irons, cameras — share what you have, use what others bring.",
    ],
    [
      "Bring your materials",
      "Scrap wood, fabric, parts, film. One person's leftovers are another's project.",
    ],
    [
      "Lock it up",
      "Community lockers so you can leave gear at the end of the day.",
    ],
    [
      "Open to anyone",
      "No membership wall. Built so neighbors can make and help each other.",
    ],
  ] as const;

  return (
    <section className="grid-paper px-5 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-5xl">{homeCopy.afterTitle}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {items.map(([t, d]) => (
            <div key={t} className="block-card p-5">
              <h3 className="text-xl">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
