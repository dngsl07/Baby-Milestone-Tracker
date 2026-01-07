import { motion } from "framer-motion";
import otterImage from "@assets/generated_images/baby_otter_mascot_transparent.png";

interface OtterMascotProps {
  size?: "sm" | "md" | "lg" | "xl";
  animation?: "wave" | "bounce" | "float" | "wiggle" | "peek";
  className?: string;
}

const sizeClasses = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
  xl: "h-24 w-24",
};

const animations = {
  wave: {
    animate: {
      rotate: [0, -15, 15, -10, 10, 0],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatDelay: 2,
      ease: "easeInOut",
    },
  },
  bounce: {
    animate: {
      y: [0, -8, 0],
      scale: [1, 1.05, 1],
    },
    transition: {
      duration: 0.8,
      repeat: Infinity,
      repeatDelay: 1.5,
      ease: "easeInOut",
    },
  },
  float: {
    animate: {
      y: [0, -6, 0],
      rotate: [0, 2, 0, -2, 0],
    },
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  wiggle: {
    animate: {
      rotate: [0, -5, 5, -5, 5, 0],
      scale: [1, 1.02, 1],
    },
    transition: {
      duration: 0.6,
      repeat: Infinity,
      repeatDelay: 3,
      ease: "easeInOut",
    },
  },
  peek: {
    animate: {
      x: [0, 5, 0],
      rotate: [0, 5, 0],
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatDelay: 2,
      ease: "easeInOut",
    },
  },
};

export function OtterMascot({ 
  size = "md", 
  animation = "float",
  className = "" 
}: OtterMascotProps) {
  const animationConfig = animations[animation];
  
  return (
    <motion.img
      src={otterImage}
      alt="Otter mascot"
      className={`object-contain mix-blend-multiply dark:mix-blend-screen dark:invert ${sizeClasses[size]} ${className}`}
      animate={animationConfig.animate}
      transition={animationConfig.transition}
      whileHover={{ scale: 1.1 }}
    />
  );
}
