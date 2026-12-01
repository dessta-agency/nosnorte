import type { ReactNode } from "react";

export type HeroSlide = {
  id: string;
  image: string;
  href: string;
  title: string;
  cta: string;
};

export type CarouselProps = {
  children: ReactNode;
  autoplayDelay?: number;
  loop?: boolean;
  className?: string;
};
