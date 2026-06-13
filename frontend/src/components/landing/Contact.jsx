import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Navigation,
} from "lucide-react";
import { BUSINESS, CALL_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function Contact() {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#007AFF] mb-4">
            Get in Touch
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.02] tracking-tight">
            Drop in. Or just
            <br />
            <span className="text-zinc-500">drop a message.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative rounded-sm overflow-hidden border border-white/5 min-h-[400px] lg:min-h-[520px]"
            data-testid="contact-map"
          >
            <iframe
              title="Pooja Car A/C Location"
              src={BUSINESS.mapsEmbed}
              className="absolute inset-0 w-full h-full grayscale-[20%] contrast-110"
              style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute bottom-5 left-5 right-5 glass p-4 rounded-sm flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#007AFF]" />
                <div>
                  <div className="text-white text-sm font-medium">
                    {BUSINESS.name}
                  </div>
                  <div className="text-zinc-400 text-xs">
                    {BUSINESS.shortAddress}
                  </div>
                </div>
              </div>
              <a
                href={BUSINESS.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="get-directions-button"
                className="flex items-center gap-2 px-4 py-2 bg-[#007AFF] text-white text-xs font-medium rounded-sm hover:brightness-110 transition"
              >
                <Navigation className="w-3.5 h-3.5" /> Directions
              </a>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            <a
              href={CALL_LINK}
              data-testid="contact-call"
              className="glass p-6 rounded-sm flex items-center gap-4 group hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-md bg-[#007AFF]/15 border border-[#007AFF]/30 flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#007AFF]" strokeWidth={1.6} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                  Call us
                </div>
                <div className="text-white font-medium text-base">
                  {BUSINESS.phone}
                </div>
                <a
                  href={`tel:${BUSINESS.phone2Raw}`}
                  data-testid="contact-call-2"
                  className="text-zinc-400 hover:text-white text-sm transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  {BUSINESS.phone2}
                </a>
              </div>
              <span className="text-xs text-zinc-500 group-hover:text-[#007AFF] transition-colors">
                Tap →
              </span>
            </a>

            <a
              href={WHATSAPP_LINK()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp"
              className="glass p-6 rounded-sm flex items-center gap-4 group hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-md bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center">
                <MessageCircle
                  className="w-5 h-5 text-[#25D366]"
                  strokeWidth={1.6}
                />
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                  WhatsApp
                </div>
                <div className="text-white font-medium text-base">
                  {BUSINESS.whatsapp}
                </div>
              </div>
              <span className="text-xs text-zinc-500 group-hover:text-[#25D366] transition-colors">
                Tap →
              </span>
            </a>

            <a
              href={`mailto:${BUSINESS.email}`}
              data-testid="contact-email"
              className="glass p-6 rounded-sm flex items-center gap-4 group hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-md bg-white/5 border border-white/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" strokeWidth={1.6} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                  Email
                </div>
                <div className="text-white font-medium text-sm break-all">
                  {BUSINESS.email}
                </div>
              </div>
            </a>

            <div className="glass p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-4 h-4 text-[#007AFF]" />
                <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                  Working Hours
                </div>
              </div>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Mon – Sat</span>
                  <span className="text-white font-medium">
                    {BUSINESS.hours.weekdays}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Sunday</span>
                  <span className="text-zinc-500">{BUSINESS.hours.sunday}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
