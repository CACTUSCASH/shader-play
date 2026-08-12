"use client";

import { useState } from "react";
import ParticleField from "@/components/ParticleField";

export default function Home() {
  const [count, setCount] = useState(30000);
  const [size, setSize] = useState(2.4);
  const [gravity, setGravity] = useState(0.6);
  const [spread, setSpread] = useState(8);
  const [colorA, setColorA] = useState("#22C55E");
  const [colorB, setColorB] = useState("#3B82F6");

  return (
    <>
      <ParticleField
        count={count}
        size={size}
        gravity={gravity}
        spread={spread}
        colorA={colorA}
        colorB={colorB}
      />

      {/* Controls */}
      <div className="fixed top-4 left-4 z-10 max-w-xs bg-black/70 backdrop-blur-md border border-white/10 rounded-2xl p-5 space-y-4 text-white text-sm">
        <div>
          <p className="uppercase tracking-[0.3em] text-[10px] text-emerald-400 mb-1">shader play</p>
          <h1 className="text-lg font-bold">50,000 particles you can play with</h1>
        </div>

        <Slider label="Particles" value={count} min={1000} max={80000} step={1000} onChange={setCount} />
        <Slider label="Size" value={size} min={0.5} max={8} step={0.1} onChange={setSize} />
        <Slider label="Gravity" value={gravity} min={0} max={3} step={0.05} onChange={setGravity} />
        <Slider label="Spread" value={spread} min={2} max={20} step={0.2} onChange={setSpread} />

        <div className="grid grid-cols-2 gap-3">
          <ColorPicker label="Colour A" value={colorA} onChange={setColorA} />
          <ColorPicker label="Colour B" value={colorB} onChange={setColorB} />
        </div>

        <p className="text-xs text-white/50 pt-2 border-t border-white/10">
          Every vertex is animated on the GPU via a custom GLSL shader. No CPU per-frame work.
        </p>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 right-4 z-10 text-xs text-white/40">
        Built by{" "}
        <a href="https://github.com/CACTUSCASH" className="text-emerald-400 hover:text-emerald-300 underline">
          Sa&apos;ood Williams
        </a>{" "}
        · Next.js 15 · R3F · GLSL
      </div>
    </>
  );
}

function Slider({
  label, value, min, max, step, onChange,
}: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-white/70">{label}</span>
        <span className="text-emerald-400 tabular-nums">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-emerald-400"
      />
    </label>
  );
}

function ColorPicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-xs text-white/70 mb-1 block">{label}</span>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-8 rounded cursor-pointer bg-transparent border border-white/10"
      />
    </label>
  );
}
