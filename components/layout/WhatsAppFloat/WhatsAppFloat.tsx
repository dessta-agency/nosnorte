import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { COMPANY_CONTACT } from "@/constants/contacts";

export async function WhatsAppFloat() {
  const t = await getTranslations("common");

  return (
    <a
      href={COMPANY_CONTACT.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      className="group fixed right-5 bottom-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/15 bg-success shadow-md transition-[transform,box-shadow,filter] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success md:right-8 md:bottom-8"
    >
      <Image
        src="/icons/whatsapp.png"
        alt=""
        width={36}
        height={36}
        className="block h-8 w-8 rounded-full mix-blend-screen transition-transform duration-300 ease-out group-hover:scale-110"
        aria-hidden
      />
    </a>
  );
}
