import { motion } from "framer-motion";

interface FloatingShapeProps {
  className?: string;
  delay?: number;
  duration?: number;
}

function FloatingShape({ className = "", delay = 0, duration = 4 }: FloatingShapeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: [0, -15, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { 
          duration, 
          repeat: Infinity, 
          repeatType: "loop", 
          ease: "easeInOut",
          delay,
        },
      }}
      className={`absolute backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 shadow-glass ${className}`}
    />
  );
}

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <FloatingShape 
        className="w-24 h-24 rounded-2xl top-20 left-[10%] rotate-12" 
        delay={0}
        duration={4}
      />
      <FloatingShape 
        className="w-16 h-16 rounded-xl top-40 right-[15%] -rotate-12" 
        delay={0.5}
        duration={3.5}
      />
      <FloatingShape 
        className="w-32 h-32 rounded-3xl bottom-32 left-[5%] rotate-6" 
        delay={1}
        duration={4.5}
      />
      <FloatingShape 
        className="w-20 h-20 rounded-2xl bottom-20 right-[10%] -rotate-6" 
        delay={0.8}
        duration={3.8}
      />
      <FloatingShape 
        className="w-14 h-14 rounded-lg top-1/3 left-[25%] rotate-45" 
        delay={1.2}
        duration={4.2}
      />
      <FloatingShape 
        className="w-28 h-28 rounded-2xl top-1/4 right-[25%] -rotate-12" 
        delay={0.3}
        duration={3.6}
      />
      
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[150px]" />
    </div>
  );
}
