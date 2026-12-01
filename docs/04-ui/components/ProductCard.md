# ProductCard

## Responsibility

Product grid card for Opportunities: image, brief description, reference, characteristics, product condition, quote CTA, and optional “View options”.

## When to use

Use inside the products catalog grid to present a single product.

## Content rules

- Image sits in an inner light area inside a white card (no image border).
- Image hover uses `MEDIA_HOVER_MEDIA` (slight darkening). The card itself does not scale, to avoid blurring text.
- Shows title, short description (up to 4 lines; hover tooltip with full text when truncated), internal reference, characteristics (brand · category · extra options when present), and condition badge.
- Condition is either **in stock** (green badge) or **on order** (amber badge, `#AD7225`).
- Primary CTA “Request a quote” opens `ProductInquiryModal`.
- With options: outline CTA “View options” opens `ProductOptionsModal`.

## Notes

- Client Component (`"use client"`).
- Copy comes from the `products` message namespace.
- Icon: `/icons/arrowright_black.png` (view options CTA only).
