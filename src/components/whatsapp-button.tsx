import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  phone: string;
  message: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function WhatsAppButton({ phone, message, children, className, ariaLabel }: Props) {
  return (
    <a
      href={whatsappUrl(message, phone)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={
        className ??
        "inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3 text-sm font-bold text-white transition hover:bg-leaf/90"
      }
    >
      {children}
    </a>
  );
}
