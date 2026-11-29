import { CITY } from "@/lib/city";
import { MILESTONES, type MilestoneStatus } from "@/lib/milestones";
import { WorkshopScene } from "./workshop-scene";

const STATUS_LABEL: Record<MilestoneStatus, string> = {
  done: "Done",
  current: "Now",
  upcoming: "Next",
};

export function Milestones() {
  return (
    <section
      id="milestones"
      className="border-b-2 border-border md:grid md:min-h-[100dvh] md:grid-rows-[1fr_2fr_2fr]"
    >
      {/* Band 1 — header */}
      <div className="bg-poster-sky px-5 pb-6 pt-10 text-poster-ink md:flex md:min-h-0 md:flex-col md:justify-center md:px-10 md:py-8">
        <h2 className="font-display text-5xl leading-none md:text-7xl">Open Bench</h2>
        <p className="mt-2 text-xl font-bold md:text-2xl">{CITY}</p>
      </div>

      {/* Band 2 — illustration */}
      <div className="min-h-0 overflow-hidden md:h-full">
        <WorkshopScene />
      </div>

      {/* Band 3 — details */}
      <div className="relative bg-white px-5 py-8 text-poster-ink md:min-h-0 md:overflow-y-auto md:px-10 md:py-12">
        <div className="grid grid-cols-3 gap-2 text-center text-sm font-semibold md:text-base">
          <span>never too</span>
          <span>far away</span>
          <span>always there</span>
        </div>

        <div className="mt-8 flex gap-6 md:gap-10">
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
                <h3 className="mt-1 text-lg font-bold md:text-xl">{m.title}</h3>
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
