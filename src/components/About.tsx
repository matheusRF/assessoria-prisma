import { motion } from "framer-motion";
import { HandHeart, Lock, Sparkles } from "lucide-react";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  stagger,
  viewportConfig,
} from "../lib/motion";

const pillars = [
  {
    icon: HandHeart,
    title: "Acolhimento",
    text: "Antes de qualquer estratégia, escutamos. Entendemos o cotidiano da sua família e adequamos o caminho jurídico ao que faz sentido para vocês.",
  },
  {
    icon: Sparkles,
    title: "Especialização",
    text: "Atuação focada em direito da saúde, autismo e inclusão. Conhecemos os fluxos com convênios, escolas e órgãos públicos como o INSS.",
  },
  {
    icon: Lock,
    title: "Sigilo Absoluto",
    text: "Documentos médicos, laudos e dados pessoais são tratados com proteção máxima. A jornada da sua família é particular — e assim permanece.",
  },
];

export function About() {
  return (
    <section id="sobre" className="section overflow-hidden bg-prisma-paper">
      <div className="container-prisma">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={slideInLeft}
            className="lg:col-span-5"
          >
            <span className="eyebrow">Sobre a Prisma</span>
            <h2 className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl">
              Como um prisma,
              <br />
              <span className="text-gradient-copper">decompomos</span> o direito{" "}
              <br />
              em <span className="italic">soluções claras</span>.
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={slideInRight}
            className="lg:col-span-7"
          >
            <p className="text-lg leading-relaxed text-prisma-ink-soft">
              A Prisma nasceu para apoiar famílias que recebem um diagnóstico e
              precisam, ao mesmo tempo, lidar com convênios, escolas, INSS,
              terapias e a complexidade do dia a dia. Nosso papel é traduzir o
              jurídico em respostas práticas, com a sensibilidade que cada caso
              exige.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-prisma-muted">
              Atuamos com famílias de filhos atípicos — autistas, com TDAH,
              dislexia e outras condições — buscando o acesso a tratamentos,
              benefícios e direitos previstos em lei. Cada caso é estudado com
              profundidade, planejamento e acompanhamento próximo do advogado
              responsável.
            </p>

            <div className="mt-8 rounded-2xl border-l-4 border-prisma-copper bg-prisma-cream/50 p-6">
              <p className="font-display text-lg italic text-prisma-ink-soft">
                "Nosso compromisso é com a melhor qualidade de vida possível
                para o seu filho. O caminho jurídico é só um meio — o objetivo
                é o cuidado."
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {pillars.map(({ icon: Icon, title, text }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="surface-card-warm group relative overflow-hidden rounded-2xl p-8 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-prisma-copper/10 blur-2xl transition-all duration-500 group-hover:bg-prisma-copper/25" />

              <div className="relative">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-prisma-copper/15 ring-1 ring-prisma-copper/30">
                  <Icon size={20} className="text-prisma-copper" />
                </div>

                <h3 className="font-display text-2xl text-prisma-ink">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-prisma-ink-soft">
                  {text}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
