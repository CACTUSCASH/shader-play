# shader-play

A GPU-driven interactive particle playground. Fifty thousand animated points, evolved entirely on the GPU via a custom GLSL vertex shader. Tune particle count, size, gravity, spread, and colour palette in real time.

**Live demo:** _(deploy on Vercel, one click)_
**Author:** [Sa'ood Williams](https://github.com/CACTUSCASH) · Available for contract

## Why this exists

Most "particle" tutorials do the physics on the CPU and choke past a few thousand particles. This runs 50k with headroom on a mid-range laptop and 20k+ on a mid-range phone. The trick is: every particle's position, velocity, and colour are computed in the vertex shader from its stable per-vertex seed and the current time — the CPU never touches per-particle state after the initial buffer allocation.

## Stack

- Next.js 15 (App Router) + TypeScript
- React Three Fiber (@react-three/fiber)
- Custom GLSL vertex + fragment shaders
- No physics library, no CPU per-frame work

## Dev

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Scrub the sliders — every change updates uniforms in place, no re-render, no allocations.

## Licence

MIT. Copy the shader, copy the pattern, ship your own.
