import { motion } from "framer-motion";
import {
  CalendarCheck,
  ClipboardList,
  FileSearch,
  Gavel,
  IdCard,
  ScrollText,
  Stethoscope,
  Wallet,
} from "lucide-react";
import { fadeUp, stagger, viewportConfig } from "../lib/motion";

const process = [
  {
    step: "01",
    icon: CalendarCheck,
    title: "Conversa Inicial",
    text: "Entramos em contato pelo WhatsApp para entender seu caso, sem compromisso e com total sigilo.",
  },
  {
    step: "02",
    icon: FileSearch,
    title: "Análise da Documentação",
    text: "Avaliamos laudos, recibos, negativas e protocolos para mapear a estratégia mais adequada.",
  },
  {
    step: "03",
    icon: ClipboardList,
    title: "Plano de Ação",
    text: "Apresentamos o caminho jurídico recomendado, prazos estimados, custos e expectativas honestas.",
  },
  {
    step: "04",
    icon: Gavel,
    title: "Acompanhamento",
    text: "Conduzimos o processo com atualizações constantes. Você sabe o que está acontecendo a cada etapa.",
  },
];

const docs = [
  { icon: IdCard, label: "RG e CPF dos pais e da criança" },
  { icon: ScrollText, label: "Comprovante de residência" },
  { icon: Stethoscope, label: "Laudo médico com CID e diagnóstico" },
  { icon: Wallet, label: "Carteirinha do plano de saúde (se houver)" },
];

export function Process() {
  return (
    <section
      id="processo"
      className="section relative overflow-hidden bg-prisma-cream/40"
      aria-labelledby="process-title"
    >
      <div className="container-prisma">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Como Trabalhamos
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="process-title"
            className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl"
          >
            Processo simples,{" "}
            <span className="text-gradient-copper">cuidado profundo</span>.
          </motion.h2>
        </motion.div>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="absolute left-0 right-0 top-12 hidden h-px divider-soft lg:block" />

          {process.map(({ step, icon: Icon, title, text }) => (
            <motion.li
              key={step}
              variants={fadeUp}
              className="relative text-center lg:text-left"
            >
              <div className="relative inline-flex">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-prisma-copper/30 bg-white shadow-ring">
                  <Icon size={26} className="text-prisma-copper" />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-prisma-copper font-display text-sm text-prisma-paper shadow-glow"
                >
                  {step}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl text-prisma-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-prisma-ink-soft">
                {text}
              </p>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          className="mx-auto mt-20 max-w-4xl rounded-3xl border border-prisma-copper/15 bg-white p-8 shadow-card sm:p-10"
        >
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="eyebrow">Documentos Iniciais</span>
              <h3 className="heading-display mt-2 text-2xl text-prisma-ink sm:text-3xl">
                O que você vai precisar para começarmos
              </h3>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {docs.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-4 rounded-xl bg-prisma-cream/50 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-prisma-copper/20">
                  <Icon size={18} className="text-prisma-copper" />
                </div>
                <span className="text-sm font-medium text-prisma-ink">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs leading-relaxed text-prisma-muted">
            Documentos adicionais podem ser solicitados conforme o caso (negativas
            do plano, relatórios escolares, recibos, etc.). Orientamos você em cada
            etapa.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
