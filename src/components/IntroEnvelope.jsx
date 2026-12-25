import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Heart } from 'lucide-react';

export default function IntroEnvelope({ intro, onOpenStart, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    if (onOpenStart) onOpenStart();
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 650);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-[#FFF8F3] px-6 py-10"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
    >
      {/* Dekorasi latar lembut */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F6E2E5]/60 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#F6E2E5]/50 blur-3xl" />
      </div>

      <motion.div
        className="relative z-10 flex w-full max-w-sm flex-col items-center text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#C96F7C] uppercase">
          {intro.eyebrow}
        </p>

        {/* Amplop interaktif */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Buka amplop surat"
          className="group relative mb-8 mt-2 w-full max-w-[290px] cursor-pointer focus:outline-none"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          animate={isOpening ? { scale: 1.04, opacity: 0.9 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Bayangan amplop */}
          <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-[#E8D5D8] bg-[#FFFDFB] shadow-[0_18px_45px_-18px_rgba(58,45,46,0.22)]">
            {/* Kartu surat di dalam */}
            <motion.div
              className="absolute inset-x-4 top-5 bottom-4 flex flex-col items-center justify-center rounded-xl border border-[#F2E2E4] bg-[#FFF8F3] px-4 text-center shadow-sm"
              animate={isOpening ? { y: -38 } : { y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-serif-display text-lg text-[#3A2D2E]">
                {intro.title}
              </span>
              <div className="mt-2 h-px w-12 bg-[#C96F7C]/40" />
            </motion.div>

            {/* Lipatan bawah amplop */}
            <svg
              viewBox="0 0 300 200"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <polygon points="0,200 150,108 300,200" fill="#F6E2E5" opacity="0.88" />
              <polygon points="0,0 150,108 0,200" fill="#F9ECEE" opacity="0.92" />
              <polygon points="300,0 150,108 300,200" fill="#F5DFE2" opacity="0.92" />
            </svg>

            {/* Lipatan atas amplop */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-0 origin-top"
              style={{ height: '58%' }}
              animate={isOpening ? { rotateX: 165, opacity: 0.65 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg viewBox="0 0 300 116" preserveAspectRatio="none" className="h-full w-full">
                <polygon
                  points="0,0 300,0 150,112"
                  fill="#FBF0F2"
                  stroke="#E8D5D8"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>

            {/* Segel hati dusty rose */}
            <motion.div
              className="absolute top-[52%] left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C96F7C] text-white shadow-[0_6px_16px_rgba(201,111,124,0.38)]"
              animate={isOpening ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.28 }}
            >
              <Heart className="h-4.5 w-4.5 fill-current" />
            </motion.div>
          </div>
        </motion.button>

        <h1 className="font-serif-display text-3xl leading-snug font-semibold text-[#3A2D2E]">
          {intro.title}
        </h1>
        <p className="mt-2.5 max-w-[260px] text-sm leading-relaxed text-[#6C5B5C]">
          {intro.subtitle}
        </p>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="mt-7 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#C96F7C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(201,111,124,0.55)] transition-colors hover:bg-[#B25B68]"
        >
          <MailOpen className="h-4 w-4" />
          <span>{intro.buttonText}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
