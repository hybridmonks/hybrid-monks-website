"use client";

import { Pause, Play } from "lucide-react";
import { setMotionPaused, useMotionOff } from "./motion-state";

export function MotionToggle({ className = "" }: { className?: string }) {
  const off = useMotionOff();
  const Icon = off ? Play : Pause;
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!off)}
      className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-mist hover:text-white motion-reduce:hidden ${className}`}
    >
      <Icon aria-hidden className="size-4" />
      {off ? "Play animations" : "Pause animations"}
    </button>
  );
}
