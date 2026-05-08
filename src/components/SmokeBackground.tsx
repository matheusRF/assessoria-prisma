import { motion } from "framer-motion";

interface SmokeBackgroundProps {
  intensity?: "low" | "medium" | "high";
  className?: string;
}

export function SmokeBackground({
  intensity = "medium",
  className = "",
}: SmokeBackgroundProps) {
  const opacityMap = { low: 0.4, medium: 0.6, high: 0.85 };
  const opacity = opacityMap[intensity];

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 soft-bg" />

      <motion.div
        className="absolute -left-1/4 top-1/4 h-[55vh] w-[55vh] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232,147,102,0.5) 0%, transparent 65%)",
          opacity,
        }}
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-0 top-1/3 h-[50vh] w-[50vh] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(160,180,198,0.55) 0%, transparent 65%)",
          opacity,
        }}
        animate={{
          x: [0, -90, 50, 0],
          y: [0, 70, -30, 0],
          scale: [1, 0.9, 1.2, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 left-1/3 h-[45vh] w-[45vh] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(245,239,230,0.9) 0%, transparent 60%)",
          opacity,
        }}
        animate={{
          x: [0, 50, -70, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="absolute inset-0 grain" />
    </div>
  );
}
