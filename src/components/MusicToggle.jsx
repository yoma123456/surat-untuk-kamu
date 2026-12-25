import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

// Melodi romantis lembut (gaya music box / soft piano) dengan Web Audio API
const MELODY_NOTES = [
  { freq: 523.25, dur: 0.65 }, // C5
  { freq: 659.25, dur: 0.65 }, // E5
  { freq: 783.99, dur: 1.05 }, // G5
  { freq: 659.25, dur: 0.55 }, // E5
  { freq: 587.33, dur: 0.95 }, // D5
  { freq: 0, dur: 0.3 },

  { freq: 440.0, dur: 0.65 },  // A4
  { freq: 523.25, dur: 0.65 }, // C5
  { freq: 659.25, dur: 1.05 }, // E5
  { freq: 523.25, dur: 0.55 }, // C5
  { freq: 493.88, dur: 0.95 }, // B4
  { freq: 0, dur: 0.3 },

  { freq: 587.33, dur: 0.65 }, // D5
  { freq: 659.25, dur: 0.65 }, // E5
  { freq: 698.46, dur: 1.05 }, // F5
  { freq: 659.25, dur: 0.55 }, // E5
  { freq: 587.33, dur: 0.75 }, // D5
  { freq: 523.25, dur: 1.15 }, // C5
  { freq: 0, dur: 0.65 },
];

export default function MusicToggle({ music, audioContextRef, autoPlayTrigger }) {
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const noteIdxRef = useRef(0);
  const isSynthPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const hasLocalFile = Boolean(music?.src);

  const ensureAudioContext = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
      audioContextRef.current = new AudioCtx();
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().catch(() => {});
    }
    return audioContextRef.current;
  };

  const stopSynth = () => {
    isSynthPlayingRef.current = false;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playNextNote = () => {
    if (!isSynthPlayingRef.current) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const note = MELODY_NOTES[noteIdxRef.current];
    noteIdxRef.current = (noteIdxRef.current + 1) % MELODY_NOTES.length;

    if (note.freq > 0) {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const oscSoft = ctx.createOscillator();
      const gain = ctx.createGain();
      const softGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now);

      oscSoft.type = 'triangle';
      oscSoft.frequency.setValueAtTime(note.freq * 2, now);
      softGain.gain.setValueAtTime(0.08, now);

      // Volume hangat & jelas terdengar
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.22, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.dur + 0.85);

      osc.connect(gain);
      oscSoft.connect(softGain);
      softGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      oscSoft.start(now);
      osc.stop(now + note.dur + 0.95);
      oscSoft.stop(now + note.dur + 0.95);
    }

    timerRef.current = setTimeout(playNextNote, note.dur * 1000);
  };

  const startSynth = () => {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    if (!isSynthPlayingRef.current) {
      isSynthPlayingRef.current = true;
      playNextNote();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, []);

  useEffect(() => {
    if (!autoPlayTrigger) return;

    if (hasLocalFile && audioRef.current) {
      audioRef.current.volume = 0.55;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      startSynth();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlayTrigger]);

  const handleToggle = () => {
    if (hasLocalFile && audioRef.current) {
      const audio = audioRef.current;
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      return;
    }

    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      startSynth();
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {hasLocalFile && (
        <audio ref={audioRef} src={music.src} loop preload="metadata" />
      )}

      <motion.button
        type="button"
        onClick={handleToggle}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
        title={isPlaying ? 'Jeda musik' : 'Putar musik'}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-[#EED9DC] bg-white/90 p-2 text-[#3A2D2E] shadow-[0_8px_24px_-8px_rgba(58,45,46,0.2)] backdrop-blur transition-colors hover:bg-[#FBF0F2] sm:px-3.5 sm:py-2.5"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6E2E5] text-[#C96F7C] sm:h-6 sm:w-6">
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5" />
          )}
        </span>
        <span className="hidden pr-1 text-xs font-medium text-[#6C5B5C] sm:inline">
          {isPlaying ? 'Jeda' : 'Putar'}
        </span>
      </motion.button>
    </div>
  );
}
