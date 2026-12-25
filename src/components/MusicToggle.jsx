import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

// Melodi & akor warm soft piano yang tenang dan nyaman di telinga (oktaf hangat + low-pass filter)
const CHORDS = [
  // Cmaj7
  { notes: [261.63, 329.63, 392.0, 493.88], dur: 2.8 },
  // Am7
  { notes: [220.0, 261.63, 329.63, 392.0], dur: 2.8 },
  // Fmaj7
  { notes: [174.61, 220.0, 261.63, 329.63], dur: 2.8 },
  // G6
  { notes: [196.0, 246.94, 293.66, 329.63], dur: 2.8 },
];

export default function MusicToggle({ music, audioContextRef, autoPlayTrigger }) {
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const chordIdxRef = useRef(0);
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

  const playNextChord = () => {
    if (!isSynthPlayingRef.current) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const chord = CHORDS[chordIdxRef.current];
    chordIdxRef.current = (chordIdxRef.current + 1) % CHORDS.length;
    const now = ctx.currentTime;

    // Low-pass filter agar suara tetap hangat tapi cukup jelas di speaker HP
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.Q.setValueAtTime(0.6, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.48, now + 0.35);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + chord.dur + 1.4);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Mainkan nada akor sedikit bertahap (arpeggio lembut)
    chord.notes.forEach((freq, idx) => {
      const startTime = now + idx * 0.28;
      const osc = ctx.createOscillator();
      const oscBody = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const bodyGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      oscBody.type = 'triangle';
      oscBody.frequency.setValueAtTime(freq, startTime);
      bodyGain.gain.setValueAtTime(0.22, startTime);

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.52 : 0.36, startTime + 0.12);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + chord.dur + 0.9);

      osc.connect(noteGain);
      oscBody.connect(bodyGain);
      bodyGain.connect(noteGain);
      noteGain.connect(filter);

      osc.start(startTime);
      oscBody.start(startTime);
      osc.stop(startTime + chord.dur + 1.2);
      oscBody.stop(startTime + chord.dur + 1.2);
    });

    timerRef.current = setTimeout(playNextChord, chord.dur * 1000);
  };

  const startSynth = () => {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    if (!isSynthPlayingRef.current) {
      isSynthPlayingRef.current = true;
      playNextChord();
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
        className="flex cursor-pointer items-center gap-2 rounded-full border border-[#EED9DC] bg-white/95 p-2 text-[#3A2D2E] shadow-[0_8px_20px_-8px_rgba(58,45,46,0.18)] transition-colors hover:bg-[#FBF0F2] sm:px-3.5 sm:py-2.5"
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
