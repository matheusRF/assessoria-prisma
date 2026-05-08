import { motion } from "framer-motion";
import {
  HeartHandshake,
  Lock,
  MessageSquareHeart,
  Scale,
  Search,
  Users,
} from "lucide-react";
import { fadeUp, stagger, viewportConfig } from "../lib/motion";

const differentials = [
  {
    icon: Search,
    title: "Análise Personalizada",
    text: "Cada laudo, cada negativa, cada relatório é estudado em detalhe. Não trabalhamos com modelo padronizado — sua família tem uma história única.",
  },
  {
    icon: HeartHandshake,
    title: "Especialização Genuína",
    text: "Atuação dedicada ao direito da saúde e da inclusão. Conhecemos os fluxos com convênios, escolas e órgãos públicos, e o que costuma funcionar.",
  },
  {
    icon: MessageSquareHeart,
    title: "Linguagem Acolhedora",
    text: "Sem juridiquês. Você entende cada etapa, cada documento e cada decisão. Falamos como família que conversa com família.",
  },
  {
    icon: Lock,
    title: "Sigilo e Discrição",
    text: "Laudos médicos, dados da criança e informações financeiras têm proteção integral. Sua intimidade é parte do nosso trabalho.",
  },
  {
    icon: Users,
    title: "Atendimento Direto",
    text: "Você fala com o advogado responsável pelo seu caso, sem intermediários. Acompanhamento próximo do início ao fim.",
  },
  {
    icon: Scale,
    title: "Postura Ética",
    text: "Não fazemos promessas de resultado. Trabalhamos com seriedade, transparência e expectativas honestas — como manda o Código de Ética da OAB.",
  },
];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="section relative overflow-hidden bg-prisma-paper"
      aria-labelledby="differentials-title"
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
            Diferenciais
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="differentials-title"
            className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl"
          >
            Por que escolher a{" "}
            <span className="text-gradient-copper italic">Prisma</span>?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-prisma-ink-soft"
          >
            A diferença entre uma assessoria comum e uma assessoria
            especializada se sente em cada conversa.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {differentials.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="surface-card-warm group relative rounded-2xl p-7 shadow-card transition-all hover:shadow-card-hover"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-prisma-copper/10 ring-1 ring-prisma-copper/20 transition-all duration-500 group-hover:bg-prisma-copper/20">
                  <Icon size={20} className="text-prisma-copper" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-prisma-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-prisma-ink-soft">
                    {text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
