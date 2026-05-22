"use client";

import React from "react";
import { motion } from "framer-motion";

export default function FloatingCard({
  color = "blue",
  rotation = 0,
  icon: Icon,
  label,
  delay = 0,
  variant = "standard",
  className = "",
  children,
}) {
  // Color configuration mapping for light and dark modes
  const colorMap = {
    blue: {
      bg: "bg-[#1b4df2] dark:bg-[#2563eb]/95",
      text: "text-white",
      icon: "text-white",
      shadow: "shadow-[0_10px_30px_rgba(27,77,242,0.3)] dark:shadow-[0_10px_30px_rgba(37,99,235,0.2)]",
      border: "border-transparent",
    },
    orange: {
      bg: "bg-[#db7a2c] dark:bg-[#ea580c]/95",
      text: "text-white",
      icon: "text-white",
      shadow: "shadow-[0_10px_30px_rgba(219,122,44,0.3)] dark:shadow-[0_10px_30px_rgba(234,88,12,0.2)]",
      border: "border-transparent",
    },
    dark: {
      bg: "bg-[#2b273d] dark:bg-[#151224]/95",
      text: "text-[#db7a2c] dark:text-[#f97316]",
      icon: "text-[#db7a2c] dark:text-[#f97316]",
      shadow: "shadow-[0_15px_35px_rgba(43,39,61,0.25)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.4)]",
      border: "border-[#3f3b57] dark:border-[#2e2a47]",
    },
    "very-dark": {
      bg: "bg-[#242038] dark:bg-[#0c0a14]/95",
      text: "text-[#ea580c] dark:text-[#f59e0b]",
      icon: "text-[#ea580c] dark:text-[#f59e0b]",
      shadow: "shadow-[0_15px_35px_rgba(36,32,56,0.3)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.5)]",
      border: "border-[#373252] dark:border-[#1e1a2f]",
    },
    portal: {
      bg: "bg-[#c7d2fe]/80 dark:bg-[#1e293b]/80",
      text: "text-[#1e293b] dark:text-[#f8fafc]",
      icon: "text-[#db7a2c]",
      shadow: "shadow-[0_15px_35px_rgba(166,186,247,0.2)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.3)]",
      border: "border-[#a5b4fc]/50 dark:border-[#334155]/50",
    },
  };

  const scheme = colorMap[color] || colorMap.blue;

  const [isDragged, setIsDragged] = React.useState(false);

  // Animate values
  const baseRotationStyle = { "--base-rotation": `${rotation}deg` };

  // Drag configurations with custom momentum, elastic bounds, and console logging
  const dragProps = {
    drag: true,
    dragMomentum: true,
    dragElastic: 0.15,
    dragTransition: { power: 0.12, timeConstant: 200 },
    onDragStart: () => {
      setIsDragged(true);
      const cardName = label || (variant === "portal" ? "Portal Card" : "Floating Card");
      console.log(
        `%c[Drag Start] %c${cardName} %c| Rotation: ${rotation}deg`,
        "color: #ea580c; font-weight: bold;",
        "color: #3b82f6; font-weight: bold;",
        "color: #a1a1aa;"
      );
    },
    onDrag: (event, info) => {
      const cardName = label || (variant === "portal" ? "Portal Card" : "Floating Card");
      console.log(
        `%c[Dragging] %c${cardName} %c| Offset: { x: ${info.offset.x.toFixed(1)}px, y: ${info.offset.y.toFixed(1)}px } | ClientPoint: { x: ${info.point.x.toFixed(0)}px, y: ${info.point.y.toFixed(0)}px } | Rotation: ${rotation}deg`,
        "color: #eab308; font-weight: bold;",
        "color: #3b82f6; font-weight: bold;",
        "color: #a1a1aa;"
      );
    },
    onDragEnd: (event, info) => {
      const cardName = label || (variant === "portal" ? "Portal Card" : "Floating Card");
      console.log(
        `%c[Drag End] %c${cardName} %c| Final Offset: { x: ${info.offset.x.toFixed(1)}px, y: ${info.offset.y.toFixed(1)}px } | Final Rotation: ${rotation}deg`,
        "color: #22c55e; font-weight: bold;",
        "color: #3b82f6; font-weight: bold;",
        "color: #a1a1aa;"
      );
    },
    whileDrag: {
      scale: 1.06,
      boxShadow: "0 35px 60px -15px rgba(0, 0, 0, 0.3)",
      zIndex: 50,
      cursor: "grabbing",
    },
  };

  if (variant === "portal") {
    const animateConfig = isDragged
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: [0, -10, 0],
          rotate: [rotation, rotation + 0.5, rotation],
        };

    const hoverConfig = isDragged
      ? {
          scale: 1.03,
          boxShadow: "0 25px 40px -10px rgba(0,0,0,0.15)",
          transition: { duration: 0.2 },
        }
      : {
          scale: 1.03,
          y: -5,
          rotate: rotation + (rotation > 0 ? 0.8 : -0.8),
          boxShadow: "0 25px 40px -10px rgba(0,0,0,0.15)",
          transition: { duration: 0.2 },
        };

    const transitionConfig = isDragged
      ? { opacity: { duration: 0.8, delay: delay * 0.2 } }
      : {
          y: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay,
          },
          rotate: {
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay + 0.5,
          },
          opacity: { duration: 0.8, delay: delay * 0.2 },
        };

    return (
      <motion.div
        style={baseRotationStyle}
        initial={{ opacity: 0, y: 30, rotate: rotation }}
        animate={animateConfig}
        whileHover={hoverConfig}
        transition={transitionConfig}
        {...dragProps}
        className={`absolute cursor-grab active:cursor-grabbing rounded-[1.75rem] border backdrop-blur-[16px] -webkit-backdrop-blur-[16px] ${scheme.bg} ${scheme.border} ${scheme.shadow} p-4 sm:p-5 w-[280px] sm:w-[340px] flex items-stretch gap-4 select-none ${className}`}
      >
        {/* Left Orange Accent bar */}
        <div className="w-[4px] rounded-full bg-[#db7a2c] flex-shrink-0" />

        {/* Body content */}
        <div className="flex-grow flex items-center gap-3">
          {/* Custom slot / child content or default Portal mock */}
          {children ? (
            children
          ) : (
            <>
              {/* Avatar Column */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden flex-shrink-0 bg-indigo-100 dark:bg-slate-800 border-2 border-white/60 dark:border-slate-700 flex items-center justify-center">
                {/* Clean embedded vector avatar representation for offline visual elegance */}
                <svg viewBox="0 0 64 64" className="w-full h-full text-slate-700 dark:text-slate-200">
                  <circle cx="32" cy="32" r="32" fill="#dbeafe" className="dark:fill-[#1e293b]"/>
                  {/* Face base */}
                  <path d="M32 14c-8.8 0-14 4.5-14 12.8c0 4.3 2.1 7.2 4.1 8.5c2.3 1.5 3.3 2.8 3.9 4.3c1.5 3.8-1 6.4-1.2 7c-0.1 0.4 0.1 0.8 0.5 1c3.1 1.6 7 2.4 8.7 2.4c1.7 0 5.6-0.8 8.7-2.4c0.4-0.2 0.6-0.6 0.5-1c-0.2-0.6-2.7-3.2-1.2-7c0.6-1.5 1.6-2.8 3.9-4.3c2-1.3 4.1-4.2 4.1-8.5c0-8.3-5.2-12.8-14-12.8z" fill="#78350f"/>
                  {/* Skin tone details */}
                  <circle cx="32" cy="28" r="11" fill="#a16207"/>
                  {/* Hair / Beard */}
                  <path d="M21 27c0-6 5-9 11-9s11 3 11 9c0 2.2-0.5 3.8-1.5 4.8c-0.5-2.2-2.5-4-5-4c-2.2 0-4.1 1.4-4.5 3.2c-0.4-1.8-2.3-3.2-4.5-3.2c-2.5 0-4.5 1.8-5 4c-1-1-1.5-2.6-1.5-4.8z" fill="#1e1b4b"/>
                  {/* Glasses */}
                  <path d="M23 27h7v2h-7zm11 0h7v2h-7z" fill="#1e1b4b"/>
                  <rect x="30" y="27" width="4" height="1" fill="#1e1b4b"/>
                </svg>
              </div>

              {/* Text Column */}
              <div className="flex-1 flex flex-col justify-center min-w-0">
                <span className="text-[0.85rem] sm:text-[0.95rem] font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-none truncate">
                  John Doe - Portal
                </span>
                <span className="text-[0.68rem] sm:text-[0.72rem] text-slate-700 dark:text-slate-300 font-medium leading-tight mt-1 mb-1 line-clamp-2">
                  Hey! Could you please review a document for me?
                </span>
                <div className="text-[0.65rem] sm:text-[0.7rem] text-[#8697c8] dark:text-[#a0aec0] font-semibold mt-1">
                  <span className="font-bold">MAT-2233</span>
                  <span> - 2 h ago</span>
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    );
  }

  const animateConfigStandard = isDragged
    ? { opacity: 1 }
    : {
        opacity: 1,
        y: [0, -12, 0],
        rotate: [rotation, rotation + 0.6, rotation],
      };

  const hoverConfigStandard = isDragged
    ? {
        scale: 1.05,
        boxShadow: "0 25px 40px -10px rgba(0,0,0,0.15)",
        transition: { duration: 0.2 },
      }
    : {
        scale: 1.05,
        y: -6,
        rotate: rotation + (rotation > 0 ? 1 : -1),
        boxShadow: "0 25px 40px -10px rgba(0,0,0,0.15)",
        transition: { duration: 0.2 },
      };

  const transitionConfigStandard = isDragged
    ? { opacity: { duration: 0.8, delay: delay * 0.2 } }
    : {
        y: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        },
        rotate: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 0.3,
        },
        opacity: { duration: 0.8, delay: delay * 0.2 },
      };

  // Standard labeled capsule variant
  return (
    <motion.div
      style={baseRotationStyle}
      initial={{ opacity: 0, y: 40, rotate: rotation }}
      animate={animateConfigStandard}
      whileHover={hoverConfigStandard}
      transition={transitionConfigStandard}
      {...dragProps}
      className={`absolute cursor-grab active:cursor-grabbing rounded-full border border-solid py-2.5 px-6 sm:py-3.5 sm:px-8.5 flex items-center justify-center gap-2.5 sm:gap-3.5 select-none ${scheme.bg} ${scheme.border} ${scheme.shadow} ${className}`}
    >
      {Icon && <Icon className={`w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 ${scheme.icon} stroke-[2.2] flex-shrink-0`} />}
      
      {/* Label or custom children content */}
      {children ? (
        children
      ) : (
        <span className={`text-[1rem] sm:text-[1.15rem] font-bold tracking-tight ${scheme.text}`}>
          {label}
        </span>
      )}
    </motion.div>
  );
}
