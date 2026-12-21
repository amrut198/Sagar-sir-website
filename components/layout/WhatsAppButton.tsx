"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/site-config";

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

const PREFILLED_MESSAGE = "नमस्कार सागर सर, मला तुमच्या कोर्सबद्दल प्रश्न आहे.";
const SHOW_AFTER_PX = 300;

const baseClass =
  "group fixed bottom-6 left-6 z-[65] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 ring-1 ring-white/20 transition-[opacity,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

function Content() {
  return (
    <>
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path fill="currentColor" d={WHATSAPP_PATH} />
      </svg>
      <span className="pointer-events-none absolute left-14 hidden whitespace-nowrap rounded-full bg-[#07070a]/90 px-3 py-1 font-heading text-sm text-white opacity-0 ring-1 ring-white/15 transition-opacity group-hover:opacity-100 md:block">
        WhatsApp वर विचारा
      </span>
    </>
  );
}

// Appears after a short scroll so it never covers the hero. Until a support number is set
// (NEXT_PUBLIC_WHATSAPP_NUMBER), it opens the free WhatsApp Growth Community page.
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const className = `${baseClass} ${visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`;

  if (WHATSAPP_NUMBER) {
    return (
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ask Sagar Babar's team on WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={className}
      >
        <Content />
      </a>
    );
  }
  return (
    <Link
      href="/growth"
      aria-label="Join the free WhatsApp Growth Community"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={className}
    >
      <Content />
    </Link>
  );
}
