import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { BUSINESS, WHATSAPP_LINK, CALL_LINK } from "@/lib/constants";

const links = [
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "gallery", label: "Gallery" },
  { id: "insurance", label: "Insurance" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-black/70 backdrop-blur-xl border-b border-white/5"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#top" data-testid="navbar-brand" className="flex items-center gap-3.5 group">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-white p-1.5 flex items-center justify-center shadow-[0_0_24px_rgba(0,122,255,0.4)] ring-1 ring-white/10 overflow-hidden transition-transform group-hover:scale-105">
            <img
              src="/assets/pooja-logo.png"
              alt="Pooja Car A/C"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-display font-bold text-white text-lg sm:text-xl tracking-tight whitespace-nowrap">
              {BUSINESS.shortName}
            </div>
            <div className="hidden sm:block text-[9px] uppercase tracking-[0.18em] text-zinc-400 mt-0.5 whitespace-nowrap">
              Multi Car Service Station · Est. 2002
            </div>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-testid={`nav-${l.id}`}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors relative group"
            >
              {l.label}
              <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-[#007AFF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
            </a>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-2">
          <a
            href={CALL_LINK}
            data-testid="navbar-call"
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-white border border-white/10 rounded-sm hover:bg-white/5 transition-all"
          >
            <Phone className="w-4 h-4" strokeWidth={1.6} />
            {BUSINESS.phone}
          </a>
          <a
            href={WHATSAPP_LINK()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="navbar-whatsapp"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#007AFF] rounded-sm hover:brightness-110 hover:translate-y-[-1px] transition-all shadow-[0_8px_24px_rgba(0,122,255,0.3)]"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
            Book on WhatsApp
          </a>
        </div>

        <button
          data-testid="navbar-menu-toggle"
          onClick={() => setOpen(!open)}
          className="xl:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-t border-white/5"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-${l.id}`}
                  className="py-3 text-zinc-300 border-b border-white/5"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex gap-3 mt-4">
                <a
                  href={CALL_LINK}
                  data-testid="mobile-navbar-call"
                  className="flex-1 flex items-center justify-center gap-2 py-3 border border-white/10 rounded-sm text-white text-sm"
                >
                  <Phone className="w-4 h-4" /> Call
                </a>
                <a
                  href={WHATSAPP_LINK()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="mobile-navbar-whatsapp"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#007AFF] rounded-sm text-white text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
