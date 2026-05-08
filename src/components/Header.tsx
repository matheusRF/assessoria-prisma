import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "./Logo";
import { WHATSAPP_LINK } from "../lib/constants";

const navItems = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Como Funciona", href: "#processo" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-prisma-ink/8 bg-prisma-paper/85 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav
        className="container-prisma flex h-20 items-center justify-between"
        aria-label="Navegação principal"
      >
        <a
          href="#hero"
          aria-label="Página inicial - Prisma Assessoria Jurídica"
          className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prisma-copper"
        >
          <Logo size={40} animated={false} />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative text-sm font-medium uppercase tracking-[0.16em] text-prisma-ink-soft transition-colors hover:text-prisma-copper focus-visible:outline-none focus-visible:text-prisma-copper"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-prisma-copper transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden btn-whatsapp lg:inline-flex"
        >
          <MessageCircle size={16} aria-hidden="true" />
          WhatsApp
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-prisma-ink/15 bg-white/70 text-prisma-ink transition hover:border-prisma-copper hover:text-prisma-copper"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-t border-prisma-ink/8 bg-prisma-paper/95 backdrop-blur-xl"
          >
            <ul className="container-prisma flex flex-col gap-1 py-6">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-base font-medium uppercase tracking-[0.16em] text-prisma-ink-soft hover:bg-prisma-cream hover:text-prisma-copper"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <li className="px-4 pt-4">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn-whatsapp w-full"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
