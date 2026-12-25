import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, MessageCircle } from 'lucide-react';

// Variasi geseran kecil yang aman di dalam container layar HP
const SAFE_OFFSETS = [
  { x: 0, y: 0 },
  { x: 18, y: -10 },
  { x: -18, y: 8 },
  { x: 14, y: 12 },
  { x: 0, y: 0 },
];

export default function ConfessionSection({
  confession,
  senderName,
  whatsappNumber,
  whatsappMessage,
}) {
  const [accepted, setAccepted] = useState(false);
  const [noStep, setNoStep] = useState(0);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleAccept = () => {
    setAccepted(true);

    // Efek confetti hangat bernuansa dusty rose & blush
    const colors = ['#C96F7C', '#F6E2E5', '#E8A5B0', '#FFF8F3', '#D4A373'];
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.65 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
        colors,
      });
    }, 240);
  };

  const handleNoMove = () => {
    setNoStep((prev) => {
      const next = prev + 1;
      return next >= confession.noButtonSteps.length ? confession.noButtonSteps.length - 1 : next;
    });
  };

  const currentOffset = SAFE_OFFSETS[noStep % SAFE_OFFSETS.length];
  const currentNoText = confession.noButtonSteps[noStep];

  return (
    <section className="mx-auto max-w-2xl px-5 pt-14 pb-24 sm:px-8 sm:pt-18 sm:pb-28">
      <motion.div
        className="relative overflow-hidden rounded-3xl border border-[#EED9DC] bg-white/95 p-7 shadow-[0_20px_50px_-24px_rgba(58,45,46,0.22)] sm:p-11"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
      >
        {/* Garis aksen halus di atas kartu */}
        <div className="mx-auto mb-6 h-1 w-14 rounded-full bg-[#F6E2E5]" />

        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C96F7C] uppercase">
            {confession.eyebrow}
          </p>
          <h2 className="font-serif-display mt-2.5 text-2xl leading-snug font-semibold text-[#3A2D2E] sm:text-3xl">
            {confession.title}
          </h2>
        </div>

        <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-[#4E3E3F] sm:text-base">
          {confession.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="mt-7 border-t border-[#F4E6E8] pt-5 text-right">
          <p className="text-xs text-[#937F81]">{confession.signature}</p>
          <p className="font-serif-display mt-0.5 text-xl font-semibold text-[#C96F7C] italic">
            {senderName}
          </p>
        </div>

        {/* Tombol pilihan / Kartu balasan */}
        <div className="mt-9">
          <AnimatePresence mode="wait">
            {!accepted ? (
              <motion.div
                key="buttons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center gap-3.5 sm:flex-row"
              >
                <motion.button
                  type="button"
                  onClick={handleAccept}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C96F7C] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(201,111,124,0.6)] transition-colors hover:bg-[#B25B68] sm:w-auto"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  <span>{confession.yesButton}</span>
                </motion.button>

                <div className="flex w-full justify-center py-1 sm:w-auto">
                  <motion.button
                    type="button"
                    onMouseEnter={handleNoMove}
                    onClick={handleNoMove}
                    animate={{ x: currentOffset.x, y: currentOffset.y }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="w-full max-w-[260px] cursor-pointer rounded-full border border-[#E7CFD3] bg-[#FFF8F3] px-6 py-3 text-sm font-medium text-[#6C5B5C] transition-colors hover:border-[#C96F7C]/50 hover:text-[#3A2D2E] sm:w-auto"
                  >
                    {currentNoText}
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="accepted"
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="rounded-2xl border border-[#EACFD4] bg-[#FBF0F2] p-6 text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#C96F7C] text-white shadow-md">
                  <Heart className="h-6 w-6 fill-current" />
                </div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#3A2D2E]">
                  {confession.accepted.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C4B4C]">
                  {confession.accepted.message}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#C96F7C] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(201,111,124,0.55)] transition-colors hover:bg-[#B25B68]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{confession.accepted.whatsappButton}</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
