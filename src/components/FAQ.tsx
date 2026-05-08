import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeUp, stagger, viewportConfig } from "../lib/motion";

const faqs = [
  {
    q: "Quanto tempo leva para sair uma liminar?",
    a: "Liminares em casos urgentes (saúde) geralmente são analisadas com prioridade pelo Judiciário, mas o prazo é determinado pelo juiz, não pelo advogado. Cada caso depende da comarca, da urgência demonstrada e da documentação. Trabalhamos para que tudo seja protocolado da forma mais robusta possível, mas não fazemos promessa de prazo — qualquer profissional que prometa isso está em desacordo com o Código de Ética da OAB.",
  },
  {
    q: "Vocês garantem que vou ganhar o processo?",
    a: "Não. Promessa de resultado é vedada pelo Código de Ética da OAB. O que garantimos é dedicação, transparência e técnica jurídica adequada. Apresentamos honestamente as chances do seu caso após análise da documentação, e você decide com base em informações reais.",
  },
  {
    q: "Quais documentos preciso para começar?",
    a: "Para a primeira conversa, basta o relato do caso. Para iniciar uma ação, normalmente pedimos: RG e CPF, comprovante de residência, laudo médico com CID e diagnóstico, e carteirinha do plano de saúde (quando aplicável). Outros documentos podem ser solicitados conforme o caso (negativas, relatórios, recibos, etc.).",
  },
  {
    q: "Como funcionam os honorários?",
    a: "Trabalhamos com diferentes formatos conforme o caso: honorários contratuais fixos, taxa de êxito (cobrada apenas em caso de sucesso), planos de assessoria mensal para acompanhamento contínuo, ou consulta avulsa. Tudo é discutido com transparência antes de qualquer contratação, em contrato escrito.",
  },
  {
    q: "Atendem casos fora de São Paulo?",
    a: "Sim. Atuamos remotamente em todo o Brasil. As reuniões são feitas por vídeo, e o processo tramita digitalmente em praticamente todos os tribunais. Você não precisa se deslocar.",
  },
  {
    q: "Por que contratar uma assessoria especializada em vez de um advogado generalista?",
    a: "Direito da saúde e inclusão tem peculiaridades técnicas (rol da ANS, leis de inclusão, jurisprudência específica) que mudam o resultado prático. Especialização significa conhecer os caminhos que costumam funcionar e os erros que costumam atrasar — e isso impacta diretamente o cuidado do seu filho.",
  },
  {
    q: "Vocês atendem por convênio ou pela Defensoria?",
    a: "Não. Somos um escritório privado. A Defensoria Pública atende quem se enquadra nos critérios de hipossuficiência. Atendemos famílias que buscam atendimento personalizado e dedicado, com acompanhamento próximo do advogado responsável.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section relative bg-prisma-paper"
      aria-labelledby="faq-title"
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
            Perguntas Frequentes
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="faq-title"
            className="heading-display mt-4 text-4xl text-prisma-ink sm:text-5xl lg:text-6xl"
          >
            Tirando suas{" "}
            <span className="text-gradient-copper">dúvidas</span>.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-prisma-ink-soft"
          >
            Transparência desde o primeiro contato. Aqui estão as perguntas que
            mais nos fazem.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={stagger}
          className="mx-auto mt-14 max-w-3xl space-y-3"
        >
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={faq.q}
                variants={fadeUp}
                className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all ${
                  isOpen
                    ? "border-prisma-copper/40 shadow-card"
                    : "border-prisma-ink/8 hover:border-prisma-copper/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prisma-copper focus-visible:ring-offset-2"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="font-display text-lg text-prisma-ink sm:text-xl">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-prisma-copper/10 text-prisma-copper"
                  >
                    <Plus size={18} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-prisma-ink/8 px-6 py-5">
                        <p className="text-base leading-relaxed text-prisma-ink-soft">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
