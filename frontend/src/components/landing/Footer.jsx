import { Instagram, Facebook, Youtube, MessageCircle, Phone, MapPin } from "lucide-react";
import { BUSINESS, SERVICES, CALL_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function Footer() {
  const socials = [
    { icon: Instagram, href: BUSINESS.socials.instagram, label: "Instagram", testId: "social-instagram" },
    { icon: Facebook, href: BUSINESS.socials.facebook, label: "Facebook", testId: "social-facebook" },
    { icon: MessageCircle, href: BUSINESS.socials.whatsapp, label: "WhatsApp", testId: "social-whatsapp" },
    { icon: Youtube, href: BUSINESS.socials.youtube, label: "YouTube", testId: "social-youtube" },
  ];

  return (
    <footer
      data-testid="footer"
      className="relative bg-[#070707] border-t border-white/5 pt-20 pb-28 lg:pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-md bg-white p-1.5 flex items-center justify-center shadow-[0_0_25px_rgba(0,122,255,0.4)] overflow-hidden">
                <img
                  src="/assets/pooja-logo.png"
                  alt="Pooja Car A/C"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-display font-bold text-white text-xl">
                  {BUSINESS.name}
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {BUSINESS.tagline}
                </div>
              </div>
            </div>
            <p className="text-zinc-400 font-light text-sm leading-relaxed max-w-md mb-6">
              Ahilyanagar&apos;s trusted automotive workshop for A/C, engine,
              suspension, electrical and insurance claim work. {BUSINESS.yearsExperience}+ years of expertise.
            </p>

            <div className="flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-testid={s.testId}
                    className="w-11 h-11 rounded-md border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#007AFF] hover:bg-[#007AFF]/10 transition-all hover:-translate-y-0.5"
                  >
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.6} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-5">
              Services
            </div>
            <ul className="space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    data-testid={`footer-link-${s.id}`}
                    className="text-zinc-400 hover:text-white text-sm transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-5">
              Contact
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-zinc-400">
                <MapPin className="w-4 h-4 mt-0.5 text-zinc-500 shrink-0" />
                <a
                  href={BUSINESS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-address"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS.address}
                </a>
              </li>
              <li className="flex items-center gap-3 text-zinc-400">
                <Phone className="w-4 h-4 text-zinc-500" />
                <a
                  href={CALL_LINK}
                  data-testid="footer-phone"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-zinc-400">
                <MessageCircle className="w-4 h-4 text-zinc-500" />
                <a
                  href={WHATSAPP_LINK()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-whatsapp"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS.whatsapp}
                </a>
              </li>
            </ul>

            <div className="mt-6 glass p-4 rounded-sm text-xs">
              <div className="text-zinc-500 uppercase tracking-widest text-[10px] mb-1.5">
                Open Today
              </div>
              <div className="text-white">{BUSINESS.hoursShort}</div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 text-xs text-zinc-500">
          <div data-testid="copyright">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </div>

          {/* Designed by NexaWeb Solutions */}
          <a
            href="mailto:hello.nexawebsolutions@gmail.com"
            data-testid="designed-by-nexaweb"
            className="group flex items-center gap-3 px-4 py-2.5 rounded-sm border border-white/8 bg-white/[0.02] hover:bg-white/5 hover:border-white/15 transition-all"
            aria-label="Designed by NexaWeb Solutions — Email hello.nexawebsolutions@gmail.com"
          >
            <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 group-hover:text-zinc-300 transition-colors">
              Designed by
            </span>
            <div className="w-8 h-8 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0">
              <img
                src="/assets/nexaweb-logo.jpeg"
                alt="NexaWeb Solutions"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="text-[13px] font-medium text-white">
                NexaWeb Solutions
              </div>
              <div className="text-[10px] text-zinc-500 group-hover:text-[#007AFF] transition-colors">
                hello.nexawebsolutions@gmail.com
              </div>
            </div>
          </a>

          <div className="flex items-center gap-4">
            <span>Made with care in Ahilyanagar</span>
            <span className="hidden sm:inline">·</span>
            <a
              href={BUSINESS.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
