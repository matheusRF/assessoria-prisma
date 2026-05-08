import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "../lib/constants";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar via WhatsApp com a Prisma"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft ring-2 ring-white/40 transition-colors hover:bg-[#1faf52] sm:bottom-6 sm:right-6"
    >
      <span
        className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40"
        aria-hidden="true"
      />
      <MessageCircle size={22} className="relative z-10" />

      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-prisma-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-prisma-paper opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Falar com Especialista
      </span>
    </motion.a>
  );
}
