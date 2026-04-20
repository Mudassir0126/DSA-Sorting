"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrayLessonType,
  arrayLessonDefinitions,
  arrayLessonOrder,
  getArrayLessonSteps
} from "@/lib/arrays";

const DEFAULT_SPEED = 750;

export function ArrayVisualizer() {
  const [lessonType, setLessonType] = useState<ArrayLessonType>("access");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);

  const lesson = arrayLessonDefinitions[lessonType];
  const steps = useMemo(() => getArrayLessonSteps(lessonType), [lessonType]);
  const currentStep = steps[stepIndex] ?? steps[0];

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setStepIndex((current) => Math.min(current + 1, steps.length - 1));
    }, speed);

    return () => window.clearTimeout(timer);
  }, [isPlaying, speed, stepIndex, steps.length]);

  const resetLesson = (nextLesson: ArrayLessonType) => {
    setLessonType(nextLesson);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
    }

    setIsPlaying((current) => !current);
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIndex((current) => Math.min(current + 1, steps.length - 1));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setStepIndex((current) => Math.max(current - 1, 0));
  };

  const handleRestart = () => {
    setStepIndex(0);
    setIsPlaying(false);
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-white ${lesson.accentClassName}`}
            >
              Array Animation
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-ink">{lesson.title}</h2>
          </div>
          <div className="rounded-2xl border border-slate-900/10 bg-white/85 px-4 py-3 text-sm text-slate-600">
            Step {stepIndex + 1} / {steps.length}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {arrayLessonOrder.map((entry) => {
            const entryLesson = arrayLessonDefinitions[entry];
            const isActive = entry === lessonType;

            return (
              <button
                key={entry}
                type="button"
                onClick={() => resetLesson(entry)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 ${
                  isActive
                    ? "border-slate-900 bg-slate-900 text-paper"
                    : "border-slate-900/10 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {entryLesson.title}
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-slate-900/10 bg-slate-950 p-5">
          <div className="grid grid-cols-6 gap-3">
            {currentStep.array.map((value, index) => {
              const isActive = currentStep.activeIndices?.includes(index);
              const isTarget = currentStep.targetIndex === index;
              const isShift = currentStep.shiftingIndices?.includes(index);
              const isInserted = currentStep.insertedIndex === index;
              const isRemoved = currentStep.removedIndex === index;
              const isEmpty = value === null;

              let slotClassName = "border border-white/10 bg-white/5 text-white";

              if (isEmpty) {
                slotClassName = "border border-dashed border-white/15 bg-white/5 text-slate-500";
              }
              if (isShift) {
                slotClassName = "border border-teal/60 bg-teal/20 text-white";
              }
              if (isActive) {
                slotClassName = "border border-sky/70 bg-sky/25 text-white";
              }
              if (isTarget) {
                slotClassName = "border border-amber/70 bg-amber/20 text-white";
              }
              if (isInserted) {
                slotClassName = "border border-coral/70 bg-coral/25 text-white";
              }
              if (isRemoved) {
                slotClassName = "border border-coral/70 bg-coral/15 text-slate-300";
              }

              return (
                <div key={`${index}-${value ?? "empty"}`} className="text-center">
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Index {index}</div>
                  <div
                    className={`flex h-24 items-center justify-center rounded-[1.25rem] text-2xl font-black transition-all duration-500 ease-out ${slotClassName}`}
                  >
                    {value ?? "empty"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-slate-900/10 bg-slate-50 p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Current Action</p>
          <p className="mt-3 text-base leading-7 text-slate-700">{currentStep.message}</p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[auto_auto_auto_1fr]">
          <button
            type="button"
            onClick={handleRestart}
            className="rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            Restart
          </button>
          <button
            type="button"
            onClick={handleStepBack}
            className="rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            Step Back
          </button>
          <button
            type="button"
            onClick={handleStepForward}
            className="rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            Step Forward
          </button>
          <button
            type="button"
            onClick={handlePlayPause}
            className={`rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${lesson.accentClassName}`}
          >
            {isPlaying ? "Pause Animation" : "Play Animation"}
          </button>
        </div>

        <div className="mt-5 rounded-[1.5rem] border border-slate-900/10 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="array-speed" className="text-sm font-semibold text-slate-700">
              Animation Speed
            </label>
            <span className="text-sm text-slate-500">{speed} ms</span>
          </div>
          <input
            id="array-speed"
            type="range"
            min={250}
            max={1400}
            step={10}
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
            className="mt-4 w-full accent-slate-900"
          />
        </div>
      </div>

      <aside className="space-y-6">
        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">Why This Matters</h3>
          <p className="mt-4 text-sm leading-7 text-slate-700">{lesson.summary}</p>
        </div>

        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">Time Cost</h3>
          <div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-700">
            <span>Operation complexity</span>
            <span className="font-black text-ink">{lesson.complexity}</span>
          </div>
        </div>

        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">Code View</h3>
          <div className="mt-5 overflow-hidden rounded-[1.25rem] bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-200">
            {lesson.codeExample.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">Color Guide</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-700">
            <p>Amber marks the main target index.</p>
            <p>Blue shows the slot we are actively reading or visiting.</p>
            <p>Coral highlights inserted or removed values.</p>
            <p>Teal marks values that are shifting during insert or delete.</p>
          </div>
        </div>
      </aside>
    </section>
  );
}
