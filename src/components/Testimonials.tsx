import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { fadeUp, stagger, viewportConfig } from "../lib/motion";

const testimonials = [
  {
    name: "Mãe de paciente atendido",
    role: "Caso de liminar para ABA",
    text: "Estávamos perdidos com a negativa do plano. A Prisma escutou, explicou cada passo com calma e estruturou tudo. Pela primeira vez nos sentimos amparados.",
    rating: 5,
  },
  {
    name: "Família atendida em SP",
    role: "Caso BPC/LOAS",
    text: "Atendimento humanizado de verdade. Sem promessas, mas com clareza sobre o caminho. Foi essencial para conseguirmos avançar com tranquilidade.",
    rating: 5,
  },
  {
    name: "Pais de criança atípica",
    role: "Caso de inclusão escolar",
    text: "A escola havia recusado o profissional de apoio. A Prisma explicou nossos direitos e cuidou de tudo com discrição. Hoje nosso filho está incluído.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="section relative overflow-hidden bg-prisma-paper"
      aria-labelledby="testimonials-title"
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
            Depoimentos
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="testimonials-title"
            className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl"
          >
            Famílias que
            <br />
            <span className="text-gradient-copper">confiaram a nós</span>.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-sm leading-relaxed text-prisma-muted italic"
          >
            Nomes preservados em respeito ao sigilo. Os relatos refletem a
            experiência real de famílias atendidas, com autorização para
            divulgação.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map(({ name, role, text, rating }) => (
            <motion.figure
              key={role}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="surface-card-warm relative flex h-full flex-col rounded-2xl p-8 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <Quote
                className="absolute right-6 top-6 text-prisma-copper/25"
                size={48}
                aria-hidden="true"
              />

              <div className="flex gap-1" aria-label={`Avaliação ${rating} de 5`}>
                {Array.from({ length: rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-prisma-copper text-prisma-copper"
                  />
                ))}
              </div>

              <blockquote className="mt-6 flex-1 text-base leading-relaxed text-prisma-ink-soft">
                "{text}"
              </blockquote>

              <figcaption className="mt-8 border-t border-prisma-ink/10 pt-5">
                <div className="font-display text-base text-prisma-ink">
                  {name}
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-prisma-muted">
                  {role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
