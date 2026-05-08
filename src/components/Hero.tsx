import { motion } from "framer-motion";
import { ArrowRight, Heart, MessageCircle, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import { SmokeBackground } from "./SmokeBackground";
import { WHATSAPP_LINK } from "../lib/constants";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden pt-28"
      aria-labelledby="hero-title"
    >
      <SmokeBackground intensity="high" />

      <div className="container-prisma relative z-10 grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-prisma-copper/20 bg-white/70 px-4 py-2 backdrop-blur-md shadow-soft"
          >
            <Heart size={14} className="text-prisma-copper" />
            <span className="text-xs uppercase tracking-[0.28em] text-prisma-ink-soft">
              Direito da Saúde & Inclusão
            </span>
          </motion.div>

          <h1
            id="hero-title"
            className="heading-display text-4xl text-prisma-ink sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            O melhor cuidado
            <br />
            para seu filho
            <br />
            <span className="text-gradient-copper">também é um direito.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-prisma-ink-soft sm:text-xl"
          >
            Assessoria jurídica especializada em{" "}
            <strong className="font-semibold text-prisma-ink">autismo, TDAH e outros transtornos</strong>.
            Atuamos com terapias multidisciplinares, BPC/LOAS, professor
            auxiliar, redução de jornada e cannabis terapêutica — sempre com
            cuidado e discrição que sua família merece.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp group"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Falar com Especialista
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a href="#servicos" className="btn-ghost">
              Conheça nossos serviços
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-prisma-muted"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-prisma-copper" />
              <span>Atendimento sigiloso</span>
            </div>
            <div className="hidden h-4 w-px bg-prisma-ink/15 sm:block" />
            <div className="flex items-center gap-2">
              <Heart size={16} className="text-prisma-copper" />
              <span>Famílias atípicas atendidas com humanidade</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-5">
          <HeroLogo />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-prisma-paper" />
    </section>
  );
}

function HeroLogo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232,147,102,0.5) 0%, rgba(160,180,198,0.2) 40%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute inset-8 rounded-full border border-prisma-copper/35"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-prisma-copper shadow-glow" />
      </motion.div>

      <motion.div
        className="absolute inset-16 rounded-full border border-prisma-navy/25"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute -bottom-1 right-1/3 h-1.5 w-1.5 rounded-full bg-prisma-navy" />
      </motion.div>

      <motion.div
        className="relative z-10"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Logo size={180} showText={false} animated />
      </motion.div>
    </motion.div>
  );
}
