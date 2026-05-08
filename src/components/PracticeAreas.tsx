import { motion } from "framer-motion";
import {
  Activity,
  Backpack,
  Banknote,
  BookOpenCheck,
  Briefcase,
  Leaf,
  Pill,
  Receipt,
} from "lucide-react";
import { fadeUp, stagger, viewportConfig } from "../lib/motion";
import { WHATSAPP_LINK } from "../lib/constants";

const areas = [
  {
    icon: Activity,
    title: "Liminares para Terapias",
    description:
      "Atuamos para garantir cobertura de terapias multidisciplinares — ABA, fonoaudiologia, terapia ocupacional, psicologia — junto a planos de saúde.",
    badge: "Mais procurado",
  },
  {
    icon: Banknote,
    title: "BPC / LOAS",
    description:
      "Assessoria completa para concessão e revisão do Benefício de Prestação Continuada para pessoas com deficiência junto ao INSS.",
  },
  {
    icon: Backpack,
    title: "Professor Auxiliar (AEE)",
    description:
      "Ações para assegurar o direito à inclusão escolar com profissional de apoio, conforme LBI e Lei de Inclusão.",
  },
  {
    icon: Briefcase,
    title: "Redução de Jornada para Pais",
    description:
      "Pleitos de redução de jornada de trabalho sem compensação para pais de filhos com deficiência, conforme entendimento jurisprudencial.",
  },
  {
    icon: Receipt,
    title: "Reembolso de Tratamentos",
    description:
      "Recuperação de valores gastos com terapias e medicamentos não cobertos espontaneamente pelo plano de saúde.",
  },
  {
    icon: Leaf,
    title: "Cannabis Terapêutica",
    description:
      "Autorização para importação e uso medicinal, defesa em casos de apreensão e ações para cobertura pelo plano de saúde.",
  },
  {
    icon: Pill,
    title: "Medicamentos e Insumos",
    description:
      "Acesso a medicamentos de alto custo, fórmulas especiais e insumos essenciais via SUS ou plano de saúde.",
  },
  {
    icon: BookOpenCheck,
    title: "Direitos Educacionais",
    description:
      "Adaptação curricular, vagas em escolas, currículo individualizado e combate à recusa de matrícula.",
  },
];

export function PracticeAreas() {
  return (
    <section
      id="servicos"
      className="section relative overflow-hidden bg-prisma-cream/40"
      aria-labelledby="services-title"
    >
      <div className="absolute inset-0 -z-10 grain" />

      <div className="container-prisma">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Áreas de Atuação
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="services-title"
            className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl"
          >
            Atuação{" "}
            <span className="text-gradient-copper">especializada</span> em
            saúde e inclusão.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-prisma-ink-soft"
          >
            Cada caso é tratado de forma individual. Conheça as principais
            frentes em que apoiamos famílias atípicas no Brasil.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {areas.map(({ icon: Icon, title, description, badge }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-prisma-ink/8 bg-white p-7 shadow-card transition-all duration-500 hover:border-prisma-copper/30 hover:shadow-card-hover"
            >
              {badge && (
                <span className="absolute right-4 top-4 rounded-full bg-prisma-copper/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-prisma-copper">
                  {badge}
                </span>
              )}

              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-prisma-copper/10 ring-1 ring-prisma-copper/20 transition-all duration-500 group-hover:bg-prisma-copper/20 group-hover:ring-prisma-copper/40">
                <Icon
                  size={20}
                  className="text-prisma-copper transition-colors duration-500"
                />
              </div>

              <h3 className="font-display text-xl text-prisma-ink">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-prisma-ink-soft">
                {description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          className="mt-14 text-center"
        >
          <p className="mb-5 text-sm text-prisma-muted">
            Não encontrou sua situação? Cada caso é único — vamos conversar.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Conversar Sobre Meu Caso
          </a>
        </motion.div>
      </div>
    </section>
  );
}
