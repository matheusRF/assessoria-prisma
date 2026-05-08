import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  stagger,
  viewportConfig,
} from "../lib/motion";
import { SmokeBackground } from "./SmokeBackground";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_LINK,
} from "../lib/constants";

const contacts = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Atendimento prioritário",
    href: WHATSAPP_LINK,
    accent: true,
    external: true,
  },
  {
    icon: Phone,
    label: "Telefone",
    value: CONTACT_PHONE_DISPLAY,
    href: `tel:${CONTACT_PHONE_TEL}`,
    accent: false,
    external: false,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    accent: false,
    external: false,
  },
  {
    icon: MapPin,
    label: "Atendimento",
    value: "Presencial em São Paulo / Online em todo Brasil",
    href: "#",
    accent: false,
    external: false,
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Seg. a Sex. — 9h às 19h",
    href: "#",
    accent: false,
    external: false,
  },
];

export function Contact() {
  return (
    <section
      id="contato"
      className="section relative isolate overflow-hidden"
      aria-labelledby="contact-title"
    >
      <SmokeBackground intensity="medium" />

      <div className="container-prisma relative z-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={slideInLeft}
            className="lg:col-span-5"
          >
            <span className="eyebrow">Vamos conversar</span>
            <h2
              id="contact-title"
              className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl"
            >
              O primeiro passo
              <br />
              <span className="text-gradient-copper">é uma conversa</span>.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-prisma-ink-soft">
              Atendimento sigiloso pelo WhatsApp. Conte sua situação, retornaremos
              com clareza sobre os próximos passos. Sem compromisso e com toda a
              discrição.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-prisma-muted">
              <ShieldCheck size={16} className="text-prisma-copper" />
              <span>Suas informações são tratadas com sigilo absoluto.</span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={slideInRight}
            className="lg:col-span-7"
          >
            <div className="surface-card-warm rounded-3xl p-8 shadow-card sm:p-10">
              <motion.a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportConfig}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.4 }}
                className="group flex items-center justify-between gap-6 rounded-2xl bg-gradient-to-br from-[#25D366] to-[#1faf52] p-6 text-white shadow-glow transition-shadow hover:shadow-card-hover sm:p-8"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur-sm">
                    <MessageCircle size={26} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
                      Recomendado
                    </div>
                    <div className="font-display text-2xl">
                      Falar no WhatsApp
                    </div>
                    <div className="text-sm text-white/85">
                      Resposta rápida e atendimento humanizado
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={22}
                  className="hidden shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:block"
                />
              </motion.a>

              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                variants={stagger}
                className="mt-6 space-y-3"
              >
                {contacts
                  .filter((c) => !c.accent)
                  .map(({ icon: Icon, label, value, href, external }) => (
                    <motion.li key={label} variants={fadeUp}>
                      <a
                        href={href}
                        {...(external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="group flex items-center gap-4 rounded-xl border border-prisma-ink/8 bg-white p-4 transition-all hover:border-prisma-copper/30 hover:shadow-card"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-prisma-copper/10 ring-1 ring-prisma-copper/20 transition-all group-hover:bg-prisma-copper/20">
                          <Icon size={18} className="text-prisma-copper" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-prisma-muted">
                            {label}
                          </div>
                          <div className="mt-0.5 text-sm text-prisma-ink">
                            {value}
                          </div>
                        </div>
                      </a>
                    </motion.li>
                  ))}
              </motion.ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
