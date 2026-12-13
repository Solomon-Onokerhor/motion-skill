// 8 s example for a made-up brand: hook, stroke + product card, call to action that floods into the logo.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { ease, Line, sp, tween } from "./motion";

const B = { name: "Sunlane", accent: "#2457F5", ink: "#111827", paper: "#FFFFFF", sub: "#6B7280" };
const font = "Segoe UI, Helvetica, Arial, sans-serif";
const center: React.CSSProperties = { alignItems: "center", justifyContent: "center", fontFamily: font };

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={center}>
      <Line id="hook" text="Waiting for a ride?" f={f} start={4} exit={56} size={96} ink={B.ink} accent={B.accent} />
    </AbsoluteFill>
  );
};

// A wide brand stroke wipes through while one card rides out of it and rests long enough to read.
const Product: React.FC = () => {
  const f = useCurrentFrame();
  const head = tween(f, 0, 10, 0, 1);
  const tail = tween(f, 26, 38, 0, 1, ease.in);
  const card = sp(f, 6, 14, 150, 0.7);
  const out = tween(f, 90, 96, 0, 1, ease.in);
  return (
    <AbsoluteFill style={center}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d="M -300 1000 C 420 940, 1100 820, 1440 520 S 2000 40, 2300 -200" fill="none" stroke={B.accent}
          strokeWidth={320} strokeLinecap="round" pathLength={1}
          strokeDasharray={`${Math.max(0.0001, head - tail)} 3`} strokeDashoffset={-tail} />
      </svg>
      <div style={{ position: "absolute", top: 180, left: 0, right: 0, opacity: 1 - out }}>
        <Line id="book" text="Book it in one tap." f={f} start={28} size={72} ink={B.ink} accent={B.accent} />
      </div>
      <div style={{
        width: 780, padding: "44px 52px", borderRadius: 40, background: B.paper,
        boxShadow: "0 30px 80px rgba(17,24,39,0.18)",
        transform: `translateY(${out * -60}px) scale(${card})`, filter: `blur(${out * 10}px)`, opacity: 1 - out,
      }}>
        <div style={{ fontSize: 30, color: B.sub }}>Your driver</div>
        <div style={{ fontSize: 84, fontWeight: 700, color: B.ink }}>2 min away</div>
      </div>
    </AbsoluteFill>
  );
};

// Pill button rises, floods the frame with the brand colour, and the name lands on it.
const End: React.FC = () => {
  const f = useCurrentFrame();
  const pill = sp(f, 2);
  const flood = tween(f, 34, 46, 0, 1, ease.in);
  return (
    <AbsoluteFill style={center}>
      <div style={{ padding: "34px 70px", borderRadius: 80, background: B.accent, color: B.paper, fontSize: 56, fontWeight: 600, transform: `scale(${pill})`, opacity: 1 - tween(f, 34, 37, 0, 1) }}>
        Get the app
      </div>
      <div style={{ position: "absolute", width: 140, height: 140, borderRadius: 70, background: B.accent, transform: `scale(${flood * 16})`, opacity: f >= 34 ? 1 : 0 }} />
      {f >= 46 && (
        <div style={{ position: "absolute" }}>
          <Line id="logo" text={B.name} f={f} start={48} size={150} ink={B.paper} accent={B.paper} />
        </div>
      )}
      <div style={{ position: "absolute", bottom: 60, fontSize: 24, color: B.paper, opacity: tween(f, 56, 64, 0, 0.8) }}>
        Made-up brand, for demonstration
      </div>
    </AbsoluteFill>
  );
};

export const AD_FRAMES = 270;

export const Ad: React.FC = () => (
  <AbsoluteFill style={{ background: B.paper }}>
    <Sequence durationInFrames={66}><Hook /></Sequence>
    <Sequence from={66} durationInFrames={98}><Product /></Sequence>
    <Sequence from={164}><End /></Sequence>
  </AbsoluteFill>
);
