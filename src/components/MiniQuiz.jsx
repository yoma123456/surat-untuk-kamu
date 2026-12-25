import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircleHeart, ChevronRight } from 'lucide-react';

export default function MiniQuiz({ quiz }) {
  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = quiz.questions[step];

  const handleSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (step + 1 < quiz.questions.length) {
      setStep(step + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  return (
    <section className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-medium tracking-[0.2em] text-[#C96F7C] uppercase">
          {quiz.eyebrow}
        </p>
        <h2 className="font-serif-display mt-2.5 text-2xl leading-snug font-semibold text-[#3A2D2E] sm:text-3xl">
          {quiz.title}
        </h2>
        <p className="mt-2 text-sm text-[#6C5B5C]">{quiz.subtitle}</p>
      </motion.div>

      <motion.div
        className="rounded-3xl border border-[#EFE0E2] bg-white/90 p-6 shadow-[0_14px_38px_-20px_rgba(58,45,46,0.18)] sm:p-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        {!completed ? (
          <div>
            {/* Indikator progres */}
            <div className="mb-6 flex items-center justify-between text-xs text-[#937F81]">
              <span>
                Pertanyaan {step + 1} dari {quiz.questions.length}
              </span>
              <div className="flex gap-1.5">
                {quiz.questions.map((q, idx) => (
                  <span
                    key={q.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx <= step ? 'w-6 bg-[#C96F7C]' : 'w-2 bg-[#F1DCE0]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.28 }}
              >
                <h3 className="font-serif-display text-xl leading-snug font-semibold text-[#3A2D2E]">
                  {currentQuestion.question}
                </h3>

                <div className="mt-5 flex flex-col gap-3">
                  {currentQuestion.options.map((option) => {
                    const isActive = selectedOption?.label === option.label;
                    return (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => handleSelect(option)}
                        className={`w-full cursor-pointer rounded-2xl border px-4 py-3.5 text-left text-sm transition-all ${
                          isActive
                            ? 'border-[#C96F7C] bg-[#FBF0F2] font-medium text-[#3A2D2E]'
                            : 'border-[#EFE0E2] bg-[#FFFDFB] text-[#6C5B5C] hover:border-[#E3C6CB] hover:bg-[#FFF8F3]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                {/* Respons manis */}
                <AnimatePresence>
                  {selectedOption && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.3 }}
                      className="mt-5 rounded-2xl bg-[#F6E2E5]/70 p-4"
                    >
                      <div className="flex items-start gap-2.5">
                        <MessageCircleHeart className="mt-0.5 h-4 w-4 shrink-0 text-[#C96F7C]" />
                        <p className="text-sm leading-relaxed text-[#3A2D2E]">
                          {selectedOption.response}
                        </p>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#C96F7C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B25B68]"
                        >
                          <span>
                            {step + 1 < quiz.questions.length
                              ? 'Pertanyaan berikutnya'
                              : 'Lanjut ke pesan inti'}
                          </span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-4 text-center"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F6E2E5] text-[#C96F7C]">
              <MessageCircleHeart className="h-6 w-6" />
            </div>
            <h3 className="font-serif-display text-xl font-semibold text-[#3A2D2E]">
              Makasih sudah jawab semuanya!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6C5B5C]">
              Sekarang, lanjut scroll sedikit lagi ke bagian yang paling ingin aku sampaikan ya.
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
