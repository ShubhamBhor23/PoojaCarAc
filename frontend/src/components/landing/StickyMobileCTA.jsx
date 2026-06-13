import { Phone, MessageCircle, Navigation } from "lucide-react";
import { BUSINESS, CALL_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function StickyMobileCTA() {
  return (
    <div
      data-testid="sticky-mobile-cta"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-2 pointer-events-none"
    >
      <div className="pointer-events-auto glass rounded-sm border border-white/10 grid grid-cols-3 overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.6)]">
        <a
          href={CALL_LINK}
          data-testid="mobile-cta-call"
          className="flex flex-col items-center gap-1 py-3.5 text-white border-r border-white/10 active:bg-white/5"
        >
          <Phone className="w-5 h-5 text-[#007AFF]" strokeWidth={1.7} />
          <span className="text-[11px] font-medium">Call Now</span>
        </a>
        <a
          href={WHATSAPP_LINK()}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="mobile-cta-whatsapp"
          className="flex flex-col items-center gap-1 py-3.5 text-white border-r border-white/10 bg-[#007AFF] active:brightness-110"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={1.7} />
          <span className="text-[11px] font-medium">WhatsApp</span>
        </a>
        <a
          href={BUSINESS.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="mobile-cta-directions"
          className="flex flex-col items-center gap-1 py-3.5 text-white active:bg-white/5"
        >
          <Navigation className="w-5 h-5 text-[#007AFF]" strokeWidth={1.7} />
          <span className="text-[11px] font-medium">Directions</span>
        </a>
      </div>
    </div>
  );
}
