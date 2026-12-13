// Motion helpers: curves, springs, word arrival and directional blur.
import React from "react";
import { Easing, interpolate, interpolateColors, random, spring } from "remotion";

export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // fast start, long soft settle
  in: Easing.bezier(0.7, 0, 0.84, 0),
};

export const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const sp = (f: number, start: number, damping = 12, stiffness = 180, mass = 0.6) =>
  spring({ frame: f - start, fps: 30, config: { damping, stiffness, mass } });

// Seeded offset so staggers are never perfectly even.
export const jitter = (seed: string, amount: number) => (random(seed) - 0.5) * 2 * amount;

export const tween = (f: number, a: number, b: number, from: number, to: number, e = ease.out) =>
  interpolate(f, [a, b], [from, to], { ...C, easing: e });

// Each word pops in blurred, lands in the accent colour, settles to ink, then leaves upward.
export const Line: React.FC<{
  id: string; text: string; f: number; start: number; exit?: number;
  size: number; ink: string; accent: string; stagger?: number;
}> = ({ id, text, f, start, exit = 1e6, size, ink, accent, stagger = 4 }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: "0.26em", fontSize: size, fontWeight: 600, letterSpacing: "-0.02em" }}>
    {text.split(" ").map((word, i) => {
      const st = start + i * stagger;
      const out = exit + i * 2;
      return (
        <span key={i} style={{
          display: "inline-block",
          opacity: tween(f, st, st + 2, 0, 1) * tween(f, out + 1, out + 6, 1, 0),
          transform: `translateY(${tween(f, st, st + 9, jitter(id + i, 16), 0) + tween(f, out, out + 6, 0, -40, ease.in)}px) scale(${interpolate(sp(f, st), [0, 1], [0.15, 1])})`,
          filter: `blur(${tween(f, st, st + 5, 9, 0) + tween(f, out, out + 5, 0, 8, ease.in)}px)`,
          color: interpolateColors(f, [st + 2, st + 12], [accent, ink]),
        }}>{word}</span>
      );
    })}
  </div>
);
