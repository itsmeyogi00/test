import { motion } from "framer-motion";

export function FloatingLeaves({ count = 12 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 83) % 100;
        const delay = (i * 0.7) % 6;
        const duration = 10 + ((i * 1.3) % 8);
        const size = 14 + ((i * 5) % 18);
        return (
          <motion.svg
            key={i}
            initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: ["-5%", "110%"],
              x: [0, 30, -20, 10, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.55, 0.55, 0],
            }}
            transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
            style={{ left: `${left}%`, width: size, height: size }}
            className="absolute text-leaf"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C7 6 4 10 4 14a8 8 0 0016 0c0-4-3-8-8-12zm0 4c3 3 5 6 5 8a5 5 0 11-10 0c0-2 2-5 5-8z" />
          </motion.svg>
        );
      })}
    </div>
  );
}
