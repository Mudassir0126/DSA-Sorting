"use client";

import { useEffect, useMemo, useState } from "react";
import {
  createRandomArray,
} from "@/lib/sorting";
import { SortingAlgorithm, sortingStepGenerators } from "@/lib/sorting-lessons";

type SortingVisualizerProps = {
  algorithm: SortingAlgorithm;
  title: string;
  accentClassName: string;
  initialArray: number[];
  overview: string;
  complexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  pseudocode: string[];
};

const DEFAULT_SIZE = 10;

export function SortingVisualizer({
  algorithm,
  title,
  accentClassName,
  initialArray,
  overview,
  complexity,
  pseudocode
}: SortingVisualizerProps) {
  const [seed, setSeed] = useState(() => [...initialArray]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(550);

  const steps = useMemo(() => sortingStepGenerators[algorithm](seed), [algorithm, seed]);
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

  const resetSteps = (nextSeed: number[]) => {
    setSeed(nextSeed);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const handleShuffle = () => {
    resetSteps(createRandomArray(DEFAULT_SIZE));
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

  return (
    <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-white ${accentClassName}`}>
              Live Visualizer
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-ink">{title}</h2>
          </div>
          <div className="rounded-2xl border border-slate-900/10 bg-white/85 px-4 py-3 text-sm text-slate-600">
            Step {stepIndex + 1} / {steps.length}
          </div>
        </div>

        <div className="mt-8 flex h-[320px] items-end gap-3 rounded-[1.5rem] border border-slate-900/10 bg-slate-950 px-5 pb-5 pt-10">
          {currentStep.array.map((value, index) => {
            const isCompared = currentStep.comparedIndices?.includes(index);
            const isSwapped = currentStep.swappedIndices?.includes(index);
            const isSorted = currentStep.sortedIndices?.includes(index);
            const isMin = currentStep.minIndex === index;

            let barClassName = "bg-white/60";

            if (isSorted) {
              barClassName = "bg-teal";
            } else if (isSwapped) {
              barClassName = "bg-coral";
            } else if (isMin) {
              barClassName = "bg-amber";
            } else if (isCompared) {
              barClassName = "bg-sky";
            }

            return (
              <div key={`${index}-${value}`} className="flex flex-1 flex-col items-center gap-3">
                <div
                  className={`w-full rounded-t-2xl transition-all duration-500 ease-out ${barClassName}`}
                  style={{ height: `${value * 2.1}px` }}
                />
                <span className="text-xs font-bold tracking-[0.2em] text-slate-300">{value}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-slate-900/10 bg-slate-50 p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Current Action</p>
          <p className="mt-3 text-base leading-7 text-slate-700">{currentStep.message}</p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[auto_auto_auto_1fr]">
          <button
            type="button"
            onClick={handleShuffle}
            className="rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            New Array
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
            className={`rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${accentClassName}`}
          >
            {isPlaying ? "Pause Animation" : "Play Animation"}
          </button>
        </div>

        <div className="mt-5 rounded-[1.5rem] border border-slate-900/10 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor={`${title}-speed`} className="text-sm font-semibold text-slate-700">
              Animation Speed
            </label>
            <span className="text-sm text-slate-500">{speed} ms</span>
          </div>
          <input
            id={`${title}-speed`}
            type="range"
            min={180}
            max={1200}
            step={10}
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
            className="mt-4 w-full accent-slate-900"
          />
        </div>
      </div>

      <aside className="space-y-6">
        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">How It Works</h3>
          <p className="mt-4 text-sm leading-7 text-slate-700">{overview}</p>
        </div>

        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">Complexity</h3>
          <dl className="mt-5 space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between gap-4">
              <dt>Best</dt>
              <dd className="font-bold">{complexity.best}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Average</dt>
              <dd className="font-bold">{complexity.average}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Worst</dt>
              <dd className="font-bold">{complexity.worst}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Space</dt>
              <dd className="font-bold">{complexity.space}</dd>
            </div>
          </dl>
        </div>

        <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h3 className="text-xl font-black tracking-tight text-ink">Pseudocode</h3>
          <div className="mt-5 overflow-hidden rounded-[1.25rem] bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-200">
            {pseudocode.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}
