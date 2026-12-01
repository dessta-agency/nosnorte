type Milestone = {
  id: string;
  year: string;
  title: string;
  description: string;
};

type TimelineProps = {
  title: string;
  description: string;
  milestones: Milestone[];
};

export function Timeline({ title, description, milestones }: TimelineProps) {
  const columnTemplate = `repeat(${milestones.length}, minmax(0, 1fr))`;

  return (
    <div>
      <header className="mx-auto mb-10 max-w-5xl text-center md:mb-14">
        <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 font-sans text-base leading-relaxed text-secondary md:text-lg">
          {description}
        </p>
      </header>

      {/* Mobile: vertical chronological list */}
      <ol className="relative mx-auto max-w-md space-y-8 border-l border-border md:hidden">
        {milestones.map((milestone) => (
          <li key={milestone.id} className="relative pl-8">
            <span
              className="absolute top-1 left-0 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-white"
              aria-hidden="true"
            >
              •
            </span>
            <p className="font-display text-2xl text-primary">{milestone.year}</p>
            <h3 className="mt-1 font-sans text-base font-semibold text-foreground">
              {milestone.title}
            </h3>
            <p className="mt-1 font-sans text-sm leading-relaxed text-secondary">
              {milestone.description}
            </p>
          </li>
        ))}
      </ol>

      {/* Desktop: single line, labels alternating above/below */}
      <ol
        className="relative mx-auto hidden max-w-6xl px-2 md:grid lg:px-6"
        style={{
          gridTemplateColumns: columnTemplate,
          gridTemplateRows: "auto 1.5rem auto 1.5rem auto",
        }}
      >
        <li
          aria-hidden="true"
          className="pointer-events-none self-center bg-border"
          style={{
            gridRow: 3,
            gridColumn: `1 / ${milestones.length + 1}`,
            height: "1px",
          }}
        />

        {milestones.map((milestone, index) => {
          const isAbove = index % 2 === 0;
          const column = index + 1;

          return (
            <li key={milestone.id} className="contents">
              {isAbove ? (
                <div
                  className="self-end px-1 pb-2 text-center"
                  style={{ gridRow: 1, gridColumn: column }}
                >
                  <MilestoneCopy milestone={milestone} />
                </div>
              ) : null}

              <div
                className="flex justify-center"
                style={{ gridRow: 2, gridColumn: column }}
              >
                {isAbove ? <span className="h-6 w-px bg-border" /> : null}
              </div>

              <div
                className="flex justify-center"
                style={{ gridRow: 3, gridColumn: column }}
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[0.65rem] font-semibold text-white shadow-sm ring-4 ring-background">
                  {milestone.year}
                </span>
              </div>

              <div
                className="flex justify-center"
                style={{ gridRow: 4, gridColumn: column }}
              >
                {!isAbove ? <span className="h-6 w-px bg-border" /> : null}
              </div>

              {!isAbove ? (
                <div
                  className="self-start px-1 pt-2 text-center"
                  style={{ gridRow: 5, gridColumn: column }}
                >
                  <MilestoneCopy milestone={milestone} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function MilestoneCopy({ milestone }: { milestone: Milestone }) {
  return (
    <>
      <h3 className="font-sans text-sm font-semibold text-foreground md:text-base">
        {milestone.title}
      </h3>
      <p className="mt-1 font-sans text-xs leading-relaxed text-secondary md:text-sm">
        {milestone.description}
      </p>
    </>
  );
}
