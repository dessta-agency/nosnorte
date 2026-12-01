# WhatsAppFloat

## Responsibility

Fixed site-wide control that opens a WhatsApp conversation with the company number.

## When to use

Render once in the locale layout so it is available on every page.

## When not to use

Do not add per-page copies. Do not replace contact-page WhatsApp links in `ContactInfo` / footer — those remain in-context text links.

## Behaviour

- Server Component.
- Fixed to the bottom-right corner (`z-40`), always visible.
- Links to `COMPANY_CONTACT.whatsapp.url` (`target="_blank"`, `rel="noopener noreferrer"`).
- Accessible name from `common.whatsapp`.
- Icon: `/icons/whatsapp.png` on a `success` circular control.

## Stacking with BackToTop

- WhatsApp stays at the lower position (`bottom-5` / `md:bottom-8`).
- `BackToTop` sits above it (`bottom-20` / `md:bottom-24`) so both remain usable when the scroll control appears.
