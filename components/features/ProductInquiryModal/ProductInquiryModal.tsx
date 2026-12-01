"use client";

import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button/Button";
import { Modal } from "@/components/ui/Modal/Modal";
import { COMPANY_CONTACT } from "@/constants/contacts";
import type { Product } from "@/types/product";

type ProductInquiryModalProps = {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  quantityOrMeasurements?: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClassName =
  "w-full rounded-lg border border-border bg-background px-4 py-3 font-sans text-sm text-foreground transition-colors hover:border-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const inputErrorClassName = "border-error hover:border-error";

export function ProductInquiryModal({
  product,
  isOpen,
  onClose,
}: ProductInquiryModalProps) {
  const t = useTranslations("products");
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const quantityId = useId();
  const localityId = useId();
  const attachmentsId = useId();
  const messageId = useId();
  const formStatusId = useId();
  const productRefId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantityOrMeasurements, setQuantityOrMeasurements] = useState("");
  const [locality, setLocality] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [wasOpen, setWasOpen] = useState(isOpen);

  // Reset when the dialog opens (React-recommended adjust-during-render).
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setName("");
      setEmail("");
      setPhone("");
      setQuantityOrMeasurements("");
      setLocality("");
      setMessage("");
      setAttachment(null);
      setErrors({});
      setStatus("idle");
    }
  }

  function clearFieldError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      return { ...current, [field]: undefined };
    });
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};

    if (!name.trim()) {
      next.name = t("inquiry_required");
    }

    if (!email.trim()) {
      next.email = t("inquiry_required");
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = t("inquiry_invalid_email");
    }

    if (!phone.trim()) {
      next.phone = t("inquiry_required");
    }

    if (!quantityOrMeasurements.trim()) {
      next.quantityOrMeasurements = t("inquiry_required");
    }

    if (!message.trim()) {
      next.message = t("inquiry_required");
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");

    try {
      // No backend yet — simulate success. Payload targets COMPANY_CONTACT.email.
      const quoteRequest = {
        destination: COMPANY_CONTACT.email.address,
        product: {
          id: product.id,
          title: product.title,
          reference: product.reference ?? String(product.id),
        },
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        quantityOrMeasurements: quantityOrMeasurements.trim(),
        locality: locality.trim() || undefined,
        message: message.trim(),
        attachment: attachment
          ? {
              name: attachment.name,
              size: attachment.size,
              type: attachment.type,
            }
          : undefined,
      };
      void quoteRequest;

      await new Promise((resolve) => {
        setTimeout(resolve, 800);
      });

      setName("");
      setEmail("");
      setPhone("");
      setQuantityOrMeasurements("");
      setLocality("");
      setMessage("");
      setAttachment(null);
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const productLabel = product.reference
    ? `${product.title} (${product.reference})`
    : product.title;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("inquiry_title")}
      closeLabel={t("close")}
      className="max-h-[90vh] max-w-lg overflow-y-auto"
    >
      <p className="mb-2 font-sans text-sm leading-relaxed text-secondary">
        {t("inquiry_description", { product: product.title })}
      </p>
      <p
        id={productRefId}
        className="mb-6 rounded-lg border border-border bg-gray-light/50 px-3 py-2 font-sans text-xs text-foreground"
      >
        <span className="font-semibold">{t("inquiry_product_label")}:</span>{" "}
        {productLabel}
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
        noValidate
        aria-describedby={
          status === "success" || status === "error" ? formStatusId : undefined
        }
      >
        <div>
          <label
            htmlFor={nameId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_name_label")}
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className={`${inputClassName} ${errors.name ? inputErrorClassName : ""}`}
            disabled={status === "submitting"}
            required
          />
          {errors.name ? (
            <p
              id={`${nameId}-error`}
              className="mt-1.5 font-sans text-xs text-error"
              role="alert"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={emailId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_email_label")}
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
            className={`${inputClassName} ${errors.email ? inputErrorClassName : ""}`}
            disabled={status === "submitting"}
            required
          />
          {errors.email ? (
            <p
              id={`${emailId}-error`}
              className="mt-1.5 font-sans text-xs text-error"
              role="alert"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={phoneId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_phone_label")}
          </label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              clearFieldError("phone");
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            className={`${inputClassName} ${errors.phone ? inputErrorClassName : ""}`}
            disabled={status === "submitting"}
            required
          />
          {errors.phone ? (
            <p
              id={`${phoneId}-error`}
              className="mt-1.5 font-sans text-xs text-error"
              role="alert"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={quantityId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_quantity_label")}
          </label>
          <input
            id={quantityId}
            name="quantityOrMeasurements"
            type="text"
            value={quantityOrMeasurements}
            onChange={(event) => {
              setQuantityOrMeasurements(event.target.value);
              clearFieldError("quantityOrMeasurements");
            }}
            aria-invalid={Boolean(errors.quantityOrMeasurements)}
            aria-describedby={
              errors.quantityOrMeasurements
                ? `${quantityId}-error`
                : undefined
            }
            className={`${inputClassName} ${
              errors.quantityOrMeasurements ? inputErrorClassName : ""
            }`}
            disabled={status === "submitting"}
            required
          />
          {errors.quantityOrMeasurements ? (
            <p
              id={`${quantityId}-error`}
              className="mt-1.5 font-sans text-xs text-error"
              role="alert"
            >
              {errors.quantityOrMeasurements}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={localityId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_locality_label")}{" "}
            <span className="font-normal text-muted">
              ({t("inquiry_optional")})
            </span>
          </label>
          <input
            id={localityId}
            name="locality"
            type="text"
            autoComplete="address-level2"
            value={locality}
            onChange={(event) => setLocality(event.target.value)}
            className={inputClassName}
            disabled={status === "submitting"}
          />
        </div>

        <div>
          <label
            htmlFor={attachmentsId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_attachments_label")}{" "}
            <span className="font-normal text-muted">
              ({t("inquiry_optional")})
            </span>
          </label>
          <input
            id={attachmentsId}
            name="attachment"
            type="file"
            accept="image/*,.pdf"
            onChange={(event) => {
              setAttachment(event.target.files?.[0] ?? null);
            }}
            className="w-full font-sans text-sm text-foreground file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gray-light file:px-3 file:py-2 file:font-sans file:text-sm file:font-medium file:text-foreground hover:file:bg-border"
            disabled={status === "submitting"}
          />
          {attachment ? (
            <p className="mt-2 font-sans text-xs text-secondary">
              {attachment.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={messageId}
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            {t("inquiry_message_label")}
          </label>
          <textarea
            id={messageId}
            name="message"
            rows={4}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              clearFieldError("message");
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            className={`${inputClassName} min-h-24 resize-none ${
              errors.message ? inputErrorClassName : ""
            }`}
            disabled={status === "submitting"}
            required
          />
          {errors.message ? (
            <p
              id={`${messageId}-error`}
              className="mt-1.5 font-sans text-xs text-error"
              role="alert"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        {status === "success" ? (
          <p
            id={formStatusId}
            className="rounded-lg bg-success/10 px-4 py-3 font-sans text-sm text-success"
            role="status"
          >
            {t("inquiry_success", { email: COMPANY_CONTACT.email.address })}
          </p>
        ) : null}

        {status === "error" ? (
          <p
            id={formStatusId}
            className="rounded-lg bg-error/10 px-4 py-3 font-sans text-sm text-error"
            role="alert"
          >
            {t("inquiry_error")}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          disabled={status === "submitting"}
          className="w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          startIcon={
            <Image
              src="/icons/send.png"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4"
            />
          }
        >
          {status === "submitting" ? t("inquiry_submitting") : t("inquiry_submit")}
        </Button>
      </form>
    </Modal>
  );
}
