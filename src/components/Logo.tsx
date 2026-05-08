import { motion, type Variants } from "framer-motion";

interface LogoProps {
  variant?: "light" | "dark";
  showText?: boolean;
  animated?: boolean;
  className?: string;
  size?: number;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const triangleVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.2, ease: [0.65, 0, 0.35, 1] },
  },
};

const rayVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 0.85,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Logo({
  variant = "dark",
  showText = true,
  animated = true,
  className = "",
  size = 48,
}: LogoProps) {
  const triangleFill = variant === "light" ? "#fbf9f5" : "#1a1614";
  const lineColor = variant === "light" ? "#1a1614" : "#fbf9f5";
  const textColor = variant === "light" ? "text-prisma-paper" : "text-prisma-ink";

  const initial = animated ? "hidden" : false;
  const animate = animated ? "visible" : false;

  return (
    <motion.div
      className={`flex items-center gap-3 ${className}`}
      initial={initial}
      animate={animate}
      variants={containerVariants}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logotipo Prisma Assessoria Jurídica"
        role="img"
      >
        <motion.path
          d="M32 6 L58 54 L6 54 Z"
          fill={triangleFill}
          stroke={triangleFill}
          strokeWidth="1.5"
          strokeLinejoin="round"
          variants={triangleVariants}
        />
        <motion.line
          x1="32" y1="6" x2="14" y2="54"
          stroke={lineColor} strokeWidth="1" strokeLinecap="round"
          variants={rayVariants}
        />
        <motion.line
          x1="32" y1="6" x2="22" y2="54"
          stroke={lineColor} strokeWidth="1" strokeLinecap="round"
          variants={rayVariants}
        />
        <motion.line
          x1="32" y1="6" x2="32" y2="54"
          stroke={lineColor} strokeWidth="1" strokeLinecap="round"
          variants={rayVariants}
        />
        <motion.line
          x1="32" y1="6" x2="42" y2="54"
          stroke={lineColor} strokeWidth="1" strokeLinecap="round"
          variants={rayVariants}
        />
        <motion.line
          x1="32" y1="6" x2="50" y2="54"
          stroke={lineColor} strokeWidth="1" strokeLinecap="round"
          variants={rayVariants}
        />
      </motion.svg>

      {showText && (
        <motion.div
          className={`flex flex-col leading-none ${textColor}`}
          variants={textVariants}
        >
          <span className="font-display text-xl tracking-tight sm:text-2xl">
            Prisma
          </span>
          <span className="text-[10px] font-light uppercase tracking-[0.28em] opacity-70">
            Assessoria Jurídica
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
