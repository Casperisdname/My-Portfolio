"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "initializing…",
  "loading memory…",
  "checking today's tasks…",
  "ready.",
];

export default function BootScreen({ onDone }) {
  const [step, setStep] = useState(0);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (step >= MESSAGES.length) {
      const t = setTimeout(() => setHiding(true), 400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 650);
    return () => clearTimeout(t);
  }, [step]);

  useEffect(() => {
    if (hiding) {
      const t = setTimeout(onDone, 550);
      return () => clearTimeout(t);
    }
  }, [hiding, onDone]);

  const progress = Math.min(((step + 1) / MESSAGES.length) * 100, 100);
  const status = MESSAGES[Math.min(step, MESSAGES.length - 1)];

  return (
    <div
      className={`h-screen flex flex-col items-center justify-center transition-opacity duration-500 ${
        hiding ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="text-[15px] tracking-[0.32em] uppercase text-muted mb-[18px]">
        personal ai
      </div>
      <div className="font-display text-[56px] font-semibold tracking-tight">
        AYOMIDE
      </div>
      <div className="mt-2.5 text-[13.5px] text-muted">
        external brain, booting
      </div>
      <div className="w-[220px] h-0.5 bg-line rounded-full mt-10 overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 text-xs font-mono text-muted h-4">{status}</div>
    </div>
  );
}
