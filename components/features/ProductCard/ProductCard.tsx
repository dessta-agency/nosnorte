"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { useTranslations } from "next-intl";
import { ProductInquiryModal } from "@/components/features/ProductInquiryModal/ProductInquiryModal";
import { ProductOptionsModal } from "@/components/features/ProductOptionsModal/ProductOptionsModal";
import { Button } from "@/components/ui/Button/Button";
import { MEDIA_HOVER_MEDIA, SURFACE_CARD } from "@/constants/layout";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

function formatOptionLabel(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function buildCharacteristics(product: Product) {
  const parts = [
    product.brand?.trim(),
    product.category ? formatOptionLabel(product.category) : undefined,
    product.additionalOptions?.trim(),
  ].filter((part): part is string => Boolean(part));

  return parts.join(" · ");
}

function ProductDescription({ text }: { text: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    function updateTruncation() {
      if (!textRef.current) return;
      setIsTruncated(
        textRef.current.scrollHeight > textRef.current.clientHeight + 1
      );
    }

    updateTruncation();

    const observer = new ResizeObserver(updateTruncation);
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [text]);

  return (
    <div className="group/description relative">
      <p
        ref={textRef}
        className="min-h-[4.875rem] line-clamp-4 font-sans text-[0.75rem] leading-relaxed text-secondary"
      >
        {text}
      </p>
      {isTruncated ? (
        <div
          role="tooltip"
          className="pointer-events-none absolute top-full left-1/2 z-50 mt-2 hidden w-max max-w-[min(18rem,70vw)] -translate-x-1/2 rounded-lg border border-border bg-background px-3 py-2 text-left font-sans text-xs leading-relaxed text-foreground shadow-md group-hover/description:block"
        >
          {text}
        </div>
      ) : null}
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations("products");
  const imageSrc = product.thumbnail || product.images[0] || "";
  const hasMoreOptions = Boolean(product.additionalOptions);
  const characteristics = buildCharacteristics(product);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  function openInquiry() {
    setIsInquiryOpen(true);
  }

  function handleViewOptions(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    setIsOptionsOpen(true);
  }

  function handleRequestInfo() {
    setIsOptionsOpen(false);
    setIsInquiryOpen(true);
  }

  return (
    <>
      <article
        className={`group relative z-0 flex h-full flex-col ${SURFACE_CARD} p-4 shadow-sm transition-shadow duration-300 hover:z-40 hover:shadow-md has-[:focus-visible]:z-40`}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-light/30">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                className={`object-cover ${MEDIA_HOVER_MEDIA}`}
              />
            ) : (
              <div className="flex h-full items-center justify-center font-sans text-sm text-muted">
                —
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-tight text-foreground">
              {product.title}
            </h3>

            {product.description ? (
              <ProductDescription text={product.description} />
            ) : null}

            {product.reference ? (
              <p className="font-sans text-[0.65rem] text-muted">
                <span className="font-semibold text-foreground">
                  {t("reference")}:
                </span>{" "}
                {product.reference}
              </p>
            ) : null}

            {characteristics ? (
              <p className="font-sans text-[0.7rem] leading-snug text-secondary">
                <span className="font-semibold text-foreground">
                  {t("characteristics")}:
                </span>{" "}
                {characteristics}
              </p>
            ) : null}

            {product.availabilityStatus === "on_order" ? (
              <div className="mt-1 inline-flex items-center gap-1.5 self-start rounded-full bg-[#AD7225]/15 px-2.5 py-1">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#AD7225]"
                  aria-hidden
                />
                <span className="font-sans text-[0.65rem] font-semibold text-[#AD7225]">
                  {t("condition")}: {t("on_order")}
                </span>
              </div>
            ) : product.availabilityStatus === "in_stock" ? (
              <div className="mt-1 inline-flex items-center gap-1.5 self-start rounded-full bg-success/15 px-2.5 py-1">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                  aria-hidden
                />
                <span className="font-sans text-[0.65rem] font-semibold text-success">
                  {t("condition")}: {t("in_stock")}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          <Button
            type="button"
            variant="primary"
            className="w-full px-3 py-2.5 text-[0.75rem] md:px-3 md:py-2.5"
            onClick={openInquiry}
            aria-label={t("inquiry_open_label", { product: product.title })}
          >
            {t("request_quote_button")}
          </Button>

          {hasMoreOptions ? (
            <button
              type="button"
              onClick={handleViewOptions}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 font-sans text-[0.75rem] font-semibold tracking-wide text-foreground transition-all hover:border-muted hover:bg-gray-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{t("view_options")}</span>
              <Image
                src="/icons/arrowright_black.png"
                alt=""
                width={12}
                height={12}
                className="shrink-0"
              />
            </button>
          ) : null}
        </div>
      </article>

      {hasMoreOptions ? (
        <ProductOptionsModal
          key={`options-${product.id}`}
          product={product}
          isOpen={isOptionsOpen}
          onClose={() => setIsOptionsOpen(false)}
          onRequestInfo={handleRequestInfo}
        />
      ) : null}

      <ProductInquiryModal
        key={`inquiry-${product.id}`}
        product={product}
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </>
  );
}
