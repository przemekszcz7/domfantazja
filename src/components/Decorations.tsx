import { motion } from "motion/react";

export const RoseBouquet = ({ className }: { className?: string }) => (
  <motion.svg
    viewBox="0 0 100 100"
    className={className}
    animate={{ rotate: [0, 2, 0, -2, 0] }}
    transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M50 80C50 80 40 60 40 45C40 35 50 30 50 30C50 30 60 35 60 45C60 60 50 80 50 80Z"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    <path
      d="M45 40C45 40 35 30 35 20C35 15 45 10 45 10C45 10 55 15 55 20C55 30 45 40 45 40Z"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    <path
      d="M55 40C55 40 65 30 65 20C65 15 75 10 75 10C75 10 85 15 85 20C85 30 75 40 75 40Z"
      stroke="currentColor"
      strokeWidth="0.5"
      transform="rotate(-20 55 40)"
    />
    <path
      d="M35 40C35 40 25 30 25 20C25 15 15 10 15 10C15 10 5 15 5 20C5 30 15 40 15 40Z"
      stroke="currentColor"
      strokeWidth="0.5"
      transform="rotate(20 35 40)"
    />
  </motion.svg>
);

export const WeddingArch = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 150V60C20 20 180 20 180 60V150"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="4 4"
    />
    <circle cx="20" cy="150" r="2" fill="currentColor" />
    <circle cx="180" cy="150" r="2" fill="currentColor" />
    <path d="M10 60C10 60 40 50 100 50C160 50 190 60 190 60" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

export const InterlockingRings = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 60 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="40" cy="20" r="15" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const LeafGarland = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 400 20" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0 10C50 5 100 15 150 10C200 5 250 15 300 10C350 5 400 15 400 10"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    {[...Array(10)].map((_, i) => (
      <path
        key={i}
        d={`M${i * 40 + 20} 10 Q${i * 40 + 25} 0 ${i * 40 + 30} 10`}
        stroke="currentColor"
        strokeWidth="0.5"
      />
    ))}
  </svg>
);

export const Butterfly = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.svg
    viewBox="0 0 20 20"
    className={className}
    animate={{
      x: [0, 50, 100, 50, 0],
      y: [0, -30, 0, 30, 0],
      rotate: [0, 10, -10, 0],
    }}
    transition={{
      duration: 12,
      ease: "easeInOut",
      repeat: Infinity,
      delay: delay,
    }}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 10C10 10 5 5 2 8C0 10 5 12 10 10ZM10 10C10 10 15 5 18 8C20 10 15 12 10 10ZM10 10C10 10 5 15 2 12C0 10 5 8 10 10ZM10 10C10 10 15 15 18 12C20 10 15 8 10 10Z" />
  </motion.svg>
);

export const Petal = ({ className, delay = 0, x = 0 }: { className?: string; delay?: number; x: number }) => (
  <motion.div
    className={`absolute w-3 h-3 bg-brand-pink-pale rounded-full blur-[1px] ${className}`}
    initial={{ y: -20, x: x, opacity: 0 }}
    animate={{
      y: 1000,
      x: x + Math.sin(delay) * 100,
      rotate: 360,
      opacity: [0, 0.6, 0.6, 0],
    }}
    transition={{
      duration: 10 + Math.random() * 5,
      repeat: Infinity,
      delay: delay,
      ease: "linear",
    }}
  />
);

export const Dove = ({ className }: { className?: string }) => (
  <motion.svg
    viewBox="0 0 40 40"
    className={className}
    initial={{ x: -100, y: 50, opacity: 0 }}
    animate={{ x: 1200, y: -50, opacity: [0, 0.4, 0.4, 0] }}
    transition={{ duration: 25, ease: "linear" }}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20 20C20 20 10 15 5 25C2 30 15 30 20 20ZM20 20C20 20 30 15 35 25C38 30 25 30 20 20Z" />
  </motion.svg>
);
