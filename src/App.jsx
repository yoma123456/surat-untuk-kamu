import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { content } from './data/content';
import IntroEnvelope from './components/IntroEnvelope';
import MusicToggle from './components/MusicToggle';
import ReasonsSection from './components/ReasonsSection';
import MemoryGallery from './components/MemoryGallery';
import MiniQuiz from './components/MiniQuiz';
import ConfessionSection from './components/ConfessionSection';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const audioContextRef = useRef(null);

  // Unlock AudioContext langsung saat klik tombol "Buka Surat Ini"
  const unlockAudio = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
      audioContextRef.current = new AudioCtx();
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().catch(() => {});
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFF8F3] text-[#3A2D2E]">
      <AnimatePresence>
        {!isOpened && (
          <IntroEnvelope
            intro={content.intro}
            onOpenStart={unlockAudio}
            onOpen={() => setIsOpened(true)}
          />
        )}
      </AnimatePresence>

      {isOpened && (
        <>
          <MusicToggle
            music={content.music}
            audioContextRef={audioContextRef}
            autoPlayTrigger={isOpened}
          />

          <motion.main
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="relative"
          >
            {/* Hero / Pengantar hangat */}
            <header className="mx-auto flex min-h-[82svh] max-w-2xl flex-col items-center justify-center px-6 py-16 text-center sm:px-8 sm:py-20">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.55 }}
                className="mb-5 inline-block rounded-full border border-[#EED9DC] bg-[#FBF0F2] px-4 py-1.5 text-xs font-medium tracking-wider text-[#C96F7C]"
              >
                {content.hero.tag}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.65 }}
                className="font-serif-display text-3xl leading-[1.28] font-semibold tracking-tight text-[#3A2D2E] sm:text-5xl"
              >
                {content.hero.title}
                {content.hero.highlight && (
                  <>
                    {' '}
                    <span className="text-[#C96F7C] italic">{content.hero.highlight}</span>
                  </>
                )}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.65 }}
                className="mt-7 max-w-lg space-y-4 text-[15px] leading-relaxed text-[#6C5B5C] sm:text-base"
              >
                {content.hero.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="mt-12 flex flex-col items-center gap-2 text-xs text-[#937F81]"
              >
                <span>{content.hero.scrollHint}</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="text-[#C96F7C]"
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </motion.div>
            </header>

            {/* Garis pemisah editorial halus */}
            <div className="mx-auto h-px w-24 bg-[#EBD6DA]" />

            <ReasonsSection reasons={content.reasons} />

            <div className="mx-auto h-px w-24 bg-[#EBD6DA]" />

            <MemoryGallery gallery={content.gallery} />

            <div className="mx-auto h-px w-24 bg-[#EBD6DA]" />

            <MiniQuiz quiz={content.quiz} />

            <div className="mx-auto h-px w-24 bg-[#EBD6DA]" />

            <ConfessionSection
              confession={content.confession}
              senderName={content.senderName}
              whatsappNumber={content.whatsappNumber}
              whatsappMessage={content.whatsappMessage}
            />

            <footer className="pb-10 text-center text-xs text-[#937F81]">
              Dibuat dengan tulus oleh{' '}
              <span className="font-medium text-[#C96F7C]">{content.senderName}</span>
            </footer>
          </motion.main>
        </>
      )}
    </div>
  );
}
