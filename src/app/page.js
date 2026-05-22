"use client";

import React from "react";
import { motion } from "framer-motion";
import { Gavel, Receipt, CheckSquare, FileText } from "lucide-react";
import FloatingCard from "@/components/FloatingCard";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  // Staggered entry animation settings
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-background py-16 lg:py-0 transition-colors duration-500">
      
      {/*  Dark Mode Switcher */}
      <ThemeToggle />

      {/* ── BACKGROUND CANVAS ── */}
      {/* 1. Blurred Gradient Mesh Blobs */}
      <div className="absolute top-[-5%] left-[-5%] w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] rounded-full bg-blue-400/25 dark:bg-blue-600/10 blur-[80px] sm:blur-[130px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[-5%] w-[350px] h-[350px] sm:w-[600px] sm:h-[600px] rounded-full bg-purple-400/20 dark:bg-purple-600/10 blur-[100px] sm:blur-[160px] pointer-events-none animate-pulse-slow" />

      {/* 2. Capsule Rails Grid Backdrop (Matches design mockup's gray capsules) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Left-Middle Rail */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.65, x: 0 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="absolute left-[-160px] top-[42%] w-[320px] h-[72px] rounded-full bg-[#e8edf5]/80 dark:bg-slate-900/30 border-transparent shadow-none"
        />
        {/* Bottom-Left Rail */}
        <motion.div 
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: 0.8, x: 0 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="absolute left-[-220px] top-[76%] w-[480px] h-[92px] rounded-full bg-[#e8edf5]/80 dark:bg-slate-900/30 border-transparent shadow-none"
        />
        {/* Top-Right Rail */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.5, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute right-[-120px] top-[14%] w-[420px] h-[80px] rounded-full bg-[#e8edf5]/80 dark:bg-slate-900/30 border-transparent shadow-none"
        />
        {/* Middle-Right Rail */}
        <motion.div 
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 0.65, x: 0 }}
          transition={{ duration: 1.3, delay: 0.4 }}
          className="absolute right-[-180px] top-[44%] w-[340px] h-[72px] rounded-full bg-[#e8edf5]/80 dark:bg-slate-900/30 border-transparent shadow-none"
        />
        {/* Bottom-Right Rail */}
        <motion.div 
          initial={{ opacity: 0, x: 150 }}
          animate={{ opacity: 0.75, x: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute right-[-80px] top-[66%] w-[450px] h-[88px] rounded-full bg-[#e8edf5]/80 dark:bg-slate-900/30 border-transparent shadow-none"
        />
      </div>

      {/* ── HERO CONTAINER ── */}
      <div className="relative w-full max-w-7xl px-6 sm:px-8 lg:px-12 z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center min-h-[calc(100vh-80px)]">
        
        {/* ── LEFT COLUMN: Text & Info ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col text-center lg:text-left items-center lg:items-start w-full"
        >
          {/* Core Title (Precise highlights on 'manage' and 'legal work') */}
          <motion.h1
            variants={textItemVariants}
            className="text-[2.25rem] sm:text-[3.25rem] md:text-[3.8rem] lg:text-[3.6rem] xl:text-[4.2rem] font-semibold tracking-tight leading-[1.15] text-[#5e6680] dark:text-slate-400 select-none w-full"
          >
            <span className="block lg:whitespace-nowrap">A single platform to</span>
            <span className="block lg:whitespace-nowrap">
              <span className="text-[#2c274c] dark:text-slate-100 font-semibold">manage</span> every part of
            </span>
            <span className="block lg:whitespace-nowrap">
              your <span className="text-[#2c274c] dark:text-slate-100 font-semibold">legal work</span>
            </span>
          </motion.h1>

          {/* Subtext Description (Stylized indigo/blue) */}
          <motion.p
            variants={textItemVariants}
            className="text-[1.05rem] sm:text-[1.15rem] md:text-[1.2rem] lg:text-[1.25rem] font-medium text-[#1b4df2] dark:text-indigo-400 leading-relaxed mt-6 select-none text-left w-full max-w-none"
          >
            <span className="block lg:whitespace-nowrap">Track matters, coordinate schedules, manage</span>
            <span className="block lg:whitespace-nowrap">clients, centralize documents, and handle</span>
            <span className="block lg:whitespace-nowrap">communication - all in one system.</span>
          </motion.p>

          {/* Desktop-only Matters Card placed precisely underneath description */}
          <div className="relative w-full h-[110px] mt-8 hidden sm:block">
            <FloatingCard
              color="orange"
              rotation={-10}
              icon={Gavel}
              label="Matters"
              delay={0.4}
              className="left-[70%] top-2 scale-[1.5] origin-left"
            />
          </div>
        </motion.div>

        {/* ── RIGHT COLUMN: Chaotic but Organized Floating Canvas ── */}
        <div className="lg:col-span-6 w-full relative min-h-[400px] sm:min-h-[550px] lg:min-h-[650px] flex items-center justify-center">
          
          {/* DESKTOP FLOATING VIEWPORT (Absolute layout matching mockup) */}
          <div className="hidden sm:block absolute inset-0 w-full h-full">
            
            {/* 1. BILLING (Cobalt Blue Pill) */}
            <FloatingCard
              color="blue"
              rotation={12}
              icon={Receipt}
              label="Billing"
              delay={0}
              className="left-[35%] top-[50%] lg:top-[40%] scale-150"
            />

            {/* 3. JOHN DOE - PORTAL (Custom Message Box Variant) */}
            <FloatingCard
              color="portal"
              rotation={3}
              variant="portal"
              delay={0.8}
              className="left-[42%] lg:left-[15%] top-[45%] lg:top-[60%]"
            />

            {/* 4. TASKS (Dark Indigo Pill) */}
            <FloatingCard
              color="dark"
              rotation={0}
              icon={CheckSquare}
              label="Tasks"
              delay={1.2}
              className="left-[22%] lg:left-[1%] top-[70%] lg:top-[84%] scale-150"
            />

            {/* 5. DOCUMENTS (Very Dark Slate Pill) */}
            <FloatingCard
              color="very-dark"
              rotation={-10}
              icon={FileText}
              label="Documents"
              delay={1.6}
              className="left-[64%] lg:left-[53%] top-[66%] lg:top-[85%] scale-140"
            />

          </div>

          {/* MOBILE VIEWPORT: Stacked gracefully (Clean, aligned cards layout) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="sm:hidden flex flex-col gap-5 w-full max-w-[340px] px-2 items-center py-6"
          >
            {/* Explanatory visual cue */}
            <div className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider mb-2 select-none">
              Interactive Services
            </div>

            {/* Billing - Mobile */}
            <div className="w-full relative h-[64px]">
              <FloatingCard
                color="blue"
                rotation={0}
                icon={Receipt}
                label="Billing"
                delay={0}
                className="w-full left-0 top-0 h-full flex items-center justify-start px-6 rounded-[1.2rem]"
              />
            </div>

            {/* Matters - Mobile */}
            <div className="w-full relative h-[64px]">
              <FloatingCard
                color="orange"
                rotation={0}
                icon={Gavel}
                label="Matters"
                delay={0.1}
                className="w-full left-0 top-0 h-full flex items-center justify-start px-6 rounded-[1.2rem]"
              />
            </div>

            {/* John Doe Portal - Mobile */}
            <FloatingCard
              color="portal"
              rotation={0}
              variant="portal"
              delay={0.2}
              className="relative w-full left-auto top-auto h-auto flex-shrink-0"
            />

            {/* Tasks - Mobile */}
            <div className="w-full relative h-[64px]">
              <FloatingCard
                color="dark"
                rotation={0}
                icon={CheckSquare}
                label="Tasks"
                delay={0.3}
                className="w-full left-0 top-0 h-full flex items-center justify-start px-6 rounded-[1.rem]"
              />
            </div>

            {/* Documents - Mobile */}
            <div className="w-full relative h-[64px]">
              <FloatingCard
                color="very-dark"
                rotation={0}
                icon={FileText}
                label="Documents"
                delay={0.4}
                className="w-full left-0 top-0 h-full flex items-center justify-start px-6 rounded-[1.2rem]"
              />
            </div>

          </motion.div>

        </div>

      </div>

    </main>
  );
}

