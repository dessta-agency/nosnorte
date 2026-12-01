"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/Button/Button";
import {
  Carousel,
  useCarouselAutoplay,
} from "@/components/ui/Carousel/Carousel";
import { FULL_BLEED_HERO_INSET } from "@/constants/layout";
import type { HeroSlide } from "@/types/carousel";

const SLIDES_DATA = [
  {
    id: "1",
    image: "/images/home/image1.jpg",
    href: "/showroom",
  },
  {
    id: "2",
    image: "/images/home/image2.jpg",
    href: "/contactos",
  },
  {
    id: "3",
    image: "/images/home/image3.jpg",
    href: "/oportunidades",
  },
] as const;

export function HeroCarousel() {
  const t = useTranslations("hero");

  const slides: HeroSlide[] = SLIDES_DATA.map((slide) => ({
    ...slide,
    title: t("title"),
    cta: t(`slides.${slide.id}.cta`),
  }));

  return (
    <Carousel autoplayDelay={5000} loop className="w-full">
      {slides.map((slide, index) => (
        <div key={slide.id} className="relative min-w-0 flex-[0_0_100%]">
          <div className="relative h-[calc(100dvh-5.5rem)]">
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute inset-0 flex items-end">
              <div className={`${FULL_BLEED_HERO_INSET} pb-32 md:pb-40 lg:pb-48`}>
                <div className="max-w-2xl">
                  <h2 className="mb-6 font-display text-3xl leading-tight text-white md:mb-8 md:text-4xl md:leading-tight lg:text-5xl lg:leading-tight">
                    {slide.title}
                  </h2>

                  <HeroCta href={slide.href}>{slide.cta}</HeroCta>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
}

function HeroCta({ href, children }: { href: string; children: string }) {
  const autoplay = useCarouselAutoplay();

  return (
    <Button
      variant="primary"
      showArrow
      href={href}
      onMouseEnter={() => autoplay?.pause()}
      onMouseLeave={() => autoplay?.resume()}
      onFocus={() => autoplay?.pause()}
      onBlur={() => autoplay?.resume()}
    >
      {children}
    </Button>
  );
}
