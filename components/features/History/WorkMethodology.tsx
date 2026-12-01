"use client";

import { useEffect, useRef, useState } from "react";

type MethodologyStep = {
  id: string;
  title: string;
};

type WorkMethodologyProps = {
  eyebrow: string;
  title: string;
  description: string;
  steps: MethodologyStep[];
};

function MethodologyStepItem({
  step,
  index,
}: {
  step: MethodologyStep;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion is handled by Tailwind `motion-reduce` utilities below.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      {
        threshold: 0.35,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`relative grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 border-b border-border/70 py-8 transition-[opacity,transform] duration-700 ease-out last:border-b-0 md:gap-x-10 md:py-10 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-16 opacity-0"
      }`}
    >
      <span className="font-display text-3xl leading-none text-primary/70 md:text-4xl">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="max-w-xl font-sans text-base font-semibold leading-snug text-foreground md:text-lg">
        {step.title}
      </h3>
    </li>
  );
}

export function WorkMethodology({
  eyebrow,
  title,
  description,
  steps,
}: WorkMethodologyProps) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:items-start">
      <header className="max-w-md lg:sticky lg:top-28">
        <p className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 font-sans text-base leading-relaxed text-secondary md:text-lg">
          {description}
        </p>
      </header>

      <ol>
        {steps.map((step, index) => (
          <MethodologyStepItem key={step.id} step={step} index={index} />
        ))}
      </ol>
    </div>
  );
}
