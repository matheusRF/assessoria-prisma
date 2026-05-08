import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT_EMAIL, WHATSAPP_LINK } from "../lib/constants";

const links = {
  Serviços: [
    "Liminares para Terapias",
    "BPC / LOAS",
    "Professor Auxiliar",
    "Cannabis Terapêutica",
  ],
  Institucional: ["Sobre", "Diferenciais", "Como Funciona", "FAQ"],
  Legal: [
    "Política de Privacidade",
    "Termos de Uso",
    "LGPD",
    "Código de Ética OAB",
  ],
};

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "#", external: true },
  { icon: Instagram, label: "Instagram", href: "#", external: true },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: WHATSAPP_LINK,
    external: true,
  },
  { icon: Mail, label: "E-mail", href: `mailto:${CONTACT_EMAIL}`, external: false },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-prisma-ink/8 bg-prisma-cream/30">
      <div className="container-prisma py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Logo size={48} animated={false} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-prisma-ink-soft">
              Assessoria jurídica especializada em direito da saúde, autismo e
              inclusão. Estratégia, ética e cuidado para famílias atípicas em
              todo o Brasil.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-prisma-ink/15 bg-white text-prisma-ink-soft transition-all hover:border-prisma-copper hover:text-prisma-copper hover:shadow-soft"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-prisma-copper">
                  {title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-prisma-ink-soft transition-colors hover:text-prisma-copper"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-prisma-ink/8 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-prisma-muted">
            © {new Date().getFullYear()} Prisma Assessoria Jurídica. Todos os
            direitos reservados.
          </p>
          <p className="text-xs uppercase tracking-[0.25em] text-prisma-muted">
            OAB/SP — Inscrição regular
          </p>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-prisma-muted">
          Este site tem caráter exclusivamente informativo, em conformidade com o
          Código de Ética e Disciplina da OAB. Não realizamos captação indevida
          de clientela nem fazemos promessas de resultado.
        </p>
      </div>
    </footer>
  );
}
