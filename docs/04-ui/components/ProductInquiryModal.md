# ProductInquiryModal

## Responsibility

Dialog for requesting a product quote: required contact and project fields, optional locality and attachments, with temporary submit feedback until email integration exists.

## When to use

Opened from `ProductCard` via “Request a quote”, or from `ProductOptionsModal` via the quote link.

## Props

- `product`: product used for display copy and automatic article identification.
- `isOpen` / `onClose`: dialog visibility control.

## Behaviour

- Automatically identifies the article (title + reference) in the dialog.
- Required fields: name, email, mobile phone, quantity or measurements, message.
- Optional fields: locality, single photo/plan attachment (image or PDF).
- Validates required fields and email format.
- Submit is UI-only (simulated delay); payload is prepared for `geral@nosnorte.com` (`COMPANY_CONTACT.email`) until backend email send exists.
- Form state resets each time the dialog opens.

## Notes

- Client Component (`"use client"`).
- Built on shared `Modal` and `Button`.
- Copy comes from the `products` message namespace (`inquiry_*` keys).
