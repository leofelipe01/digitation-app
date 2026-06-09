"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import HandsDisplay from "./HandsDisplay";
import KeyboardDisplay from "./KeyboardDisplay";
import { getFingerForKey, Finger, FINGER_COLORS, FINGER_LABELS } from "@/lib/fingerMap";

interface TypingGameProps {
  lesson: { id: string; title: string; text: string };
  layout: "qwerty" | "abnt2";
  userId?: string;
  onComplete?: (wpm: number, accuracy: number, duration: number) => void;
}

export default function TypingGame({ lesson, layout, userId, onComplete }: TypingGameProps) {
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const containerRef = useRef<HTMLDivElement>(null);

  const text = lesson.text;
  const currentIndex = typed.length;
  const currentChar = text[currentIndex] ?? "";
  const fingerInfo = currentChar ? getFingerForKey(currentChar, layout) : null;

  const errors = [...typed].filter((c, i) => c !== text[i]).length;

  const computeStats = useCallback((typedSoFar: string, elapsed: number) => {
    const words = typedSoFar.length / 5;
    const minutes = elapsed / 60000;
    const currentWpm = minutes > 0 ? Math.round(words / minutes) : 0;
    const errs = [...typedSoFar].filter((c, i) => c !== text[i]).length;
    const currentAccuracy = typedSoFar.length > 0
      ? Math.round(((typedSoFar.length - errs) / typedSoFar.length) * 100)
      : 100;
    return { wpm: currentWpm, accuracy: currentAccuracy };
  }, [text]);

  useEffect(() => {
    if (!startTime || finished) return;
    const interval = setInterval(() => {
      const stats = computeStats(typed, Date.now() - startTime);
      setWpm(stats.wpm);
      setAccuracy(stats.accuracy);
    }, 500);
    return () => clearInterval(interval);
  }, [startTime, typed, finished, computeStats]);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (finished) return;
    if (e.key === "Tab" || e.key === "Enter") { e.preventDefault(); return; }
    if (e.key === "Backspace") {
      setTyped((t) => t.slice(0, -1));
      return;
    }
    if (e.key.length !== 1) return;

    if (!startTime) setStartTime(Date.now());

    const newTyped = typed + e.key;
    setTyped(newTyped);

    if (newTyped.length === text.length) {
      const elapsed = Date.now() - (startTime ?? Date.now());
      const stats = computeStats(newTyped, elapsed);
      setWpm(stats.wpm);
      setAccuracy(stats.accuracy);
      setFinished(true);
      if (onComplete) onComplete(stats.wpm, stats.accuracy, Math.round(elapsed / 1000));
      if (userId) {
        fetch("/api/results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lessonId: lesson.id,
            wpm: stats.wpm,
            accuracy: stats.accuracy,
            duration: Math.round(elapsed / 1000),
            layout,
          }),
        });
      }
    }
  }, [finished, startTime, typed, text, computeStats, onComplete, userId, lesson.id, layout]);

  const reset = () => {
    setTyped("");
    setStartTime(null);
    setFinished(false);
    setWpm(0);
    setAccuracy(100);
    containerRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-6 outline-none" tabIndex={0} onKeyDown={handleKeyDown} ref={containerRef}>
      {/* Stats bar */}
      <div className="flex justify-between items-center px-2">
        <div className="flex gap-6">
          <StatBox label="WPM" value={wpm} color="text-blue-400" />
          <StatBox label="Precisão" value={`${accuracy}%`} color="text-green-400" />
          <StatBox label="Erros" value={errors} color="text-red-400" />
        </div>
        <button onClick={reset} className="text-xs text-gray-400 hover:text-white border border-gray-600 hover:border-gray-400 px-3 py-1 rounded-lg transition-colors">
          Reiniciar
        </button>
      </div>

      {/* Text display */}
      <div className="bg-gray-800 rounded-xl p-6 font-mono text-xl leading-relaxed border border-gray-700 relative">
        {[...text].map((char, i) => {
          let className = "transition-colors ";
          if (i < typed.length) {
            className += typed[i] === char ? "text-green-400" : "text-red-400 bg-red-900/30";
          } else if (i === currentIndex) {
            className += "text-white bg-blue-600 rounded";
          } else {
            className += "text-gray-500";
          }
          return (
            <span key={i} className={className}>
              {char === " " ? " " : char}
            </span>
          );
        })}
      </div>

      {/* Finger indicator */}
      {fingerInfo && !finished && (
        <div
          className="flex items-center gap-3 px-4 py-2 rounded-lg border text-sm font-medium"
          style={{ borderColor: fingerInfo.color, backgroundColor: `${fingerInfo.color}15`, color: fingerInfo.color }}
        >
          <span className="text-lg">☝️</span>
          <span>Pressione com o <strong>{fingerInfo.label}</strong></span>
          <span className="ml-auto text-xs opacity-70">Tecla: <strong>{currentChar === " " ? "ESPAÇO" : currentChar.toUpperCase()}</strong></span>
        </div>
      )}

      {/* Hands display */}
      <HandsDisplay activeFinger={fingerInfo?.finger ?? null} />

      {/* Keyboard */}
      <div className="flex justify-center">
        <KeyboardDisplay activeKey={currentChar} layout={layout} />
      </div>

      {/* Finished overlay */}
      {finished && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 flex flex-col items-center gap-6 min-w-80">
            <h2 className="text-2xl font-bold text-white">🎉 Parabéns!</h2>
            <div className="flex gap-8">
              <StatBox label="WPM" value={wpm} color="text-blue-400" large />
              <StatBox label="Precisão" value={`${accuracy}%`} color="text-green-400" large />
              <StatBox label="Erros" value={errors} color="text-red-400" large />
            </div>
            <button
              onClick={reset}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatBox({ label, value, color, large }: { label: string; value: string | number; color: string; large?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span className={`${large ? "text-4xl" : "text-2xl"} font-bold ${color}`}>{value}</span>
      <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
    </div>
  );
}
