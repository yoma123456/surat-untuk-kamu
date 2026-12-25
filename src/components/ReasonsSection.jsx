import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';

export default function ReasonsSection({ reasons }) {
  const [flippedIds, setFlippedIds] = useState([]);

  const toggleCard = (id) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-14 sm:px-8 sm:py-20">
      <motion.div
        className="mb-10 text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-medium tracking-[0.2em] text-[#C96F7C] uppercase">
          {reasons.eyebrow}
        </p>
        <h2 className="font-serif-display mt-2.5 text-2xl leading-snug font-semibold text-[#3A2D2E] sm:text-3xl">
          {reasons.title}
        </h2>
        <p className="mt-2 text-sm text-[#6C5B5C]">{reasons.subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {reasons.items.map((item, index) => {
          const isFlipped = flippedIds.includes(item.id);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="perspective-1000"
            >
              <button
                type="button"
                onClick={() => toggleCard(item.id)}
                className="relative h-40 w-full cursor-pointer text-left focus:outline-none"
                aria-pressed={isFlipped}
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Sisi depan */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#EFE0E2] bg-white/90 p-5 shadow-[0_10px_28px_-16px_rgba(58,45,46,0.16)] transition-colors hover:border-[#E3C6CB]">
                    <div className="flex items-center justify-between">
                      <span className="font-serif-display text-sm font-medium text-[#C96F7C]">
                        {item.label}
                      </span>
                      <Sparkles className="h-4 w-4 text-[#D99DA6]" />
                    </div>
                    <div>
                      <h3 className="font-serif-display text-lg font-semibold text-[#3A2D2E]">
                        {item.frontTitle}
                      </h3>
                      <p className="mt-1 text-xs text-[#937F81]">Ketuk untuk membuka</p>
                    </div>
                  </div>

                  {/* Sisi belakang */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#E7C9CE] bg-[#FBF0F2] p-5 shadow-[0_10px_28px_-16px_rgba(58,45,46,0.18)]">
                    <div className="flex items-center justify-between">
                      <span className="font-serif-display text-xs font-medium tracking-wide text-[#C96F7C]">
                        {item.frontTitle}
                      </span>
                      <RotateCcw className="h-3.5 w-3.5 text-[#C96F7C]/70" />
                    </div>
                    <p className="text-sm leading-relaxed text-[#3A2D2E]">
                      {item.backText}
                    </p>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
