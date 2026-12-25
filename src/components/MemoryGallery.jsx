import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';

export default function MemoryGallery({ gallery }) {
  const [selected, setSelected] = useState(null);

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.div
        className="mb-10 text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-medium tracking-[0.2em] text-[#C96F7C] uppercase">
          {gallery.eyebrow}
        </p>
        <h2 className="font-serif-display mt-2.5 text-2xl leading-snug font-semibold text-[#3A2D2E] sm:text-3xl">
          {gallery.title}
        </h2>
        <p className="mt-2 text-sm text-[#6C5B5C]">{gallery.subtitle}</p>
      </motion.div>

      {/* Grid polaroid */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
        {gallery.items.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            whileHover={{ y: -6, rotate: 0, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            className={`polaroid-card group cursor-pointer rounded-sm p-3 pb-6 text-left transition-transform ${item.tilt}`}
          >
            {/* Area foto / placeholder gradient */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F6E2E5]">
              {item.src ? (
                <img
                  src={item.src}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${item.gradient} p-4 text-center`}
                >
                  <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-[#C96F7C] shadow-sm">
                    <Camera className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-[#7A6467]">
                    Placeholder foto
                  </span>
                </div>
              )}
              <span className="absolute top-2.5 left-2.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#C96F7C] uppercase backdrop-blur">
                {item.date}
              </span>
            </div>

            <div className="mt-3.5 px-1">
              <p className="font-serif-display text-base leading-snug text-[#3A2D2E]">
                {item.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2D2E]/50 p-5 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative w-full max-w-md rounded-2xl bg-white p-4 pb-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup pratinjau foto"
                className="absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#3A2D2E] shadow transition-colors hover:bg-[#F6E2E5]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F6E2E5]">
                {selected.src ? (
                  <img
                    src={selected.src}
                    alt={selected.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${selected.gradient} p-6 text-center`}
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/75 text-[#C96F7C] shadow-sm">
                      <Camera className="h-6 w-6" />
                    </div>
                    <p className="text-xs text-[#6C5B5C]">
                      Taruh foto aslimu di <code className="font-mono text-[#C96F7C]">{selected.filename}</code>
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 px-1">
                <p className="text-[11px] font-semibold tracking-wider text-[#C96F7C] uppercase">
                  {selected.date}
                </p>
                <h3 className="font-serif-display mt-1 text-xl font-semibold text-[#3A2D2E]">
                  {selected.caption}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6C5B5C]">
                  {selected.note}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
