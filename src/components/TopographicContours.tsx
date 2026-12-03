"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePointerMotion } from "./MotionContext";

interface Point {
  x: number;
  y: number;
}

interface CurveState {
  base: Point[];
  offsets: Point[];
  strokeWidth: number;
  active: boolean;
}

function toSmoothPath(pts: Point[], offsets?: Point[]): string {
  const get = (i: number) => ({
    x: pts[i].x + (offsets ? offsets[i].x : 0),
    y: pts[i].y + (offsets ? offsets[i].y : 0),
  });

  if (pts.length < 2) return "";
  const p0 = get(0);
  let d = `M ${p0.x.toFixed(1)},${p0.y.toFixed(1)}`;

  for (let i = 1; i < pts.length - 1; i++) {
    const curr = get(i);
    const next = get(i + 1);
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    d += ` Q ${curr.x.toFixed(1)},${curr.y.toFixed(1)} ${midX.toFixed(1)},${midY.toFixed(1)}`;
  }

  const last = get(pts.length - 1);
  d += ` L ${last.x.toFixed(1)},${last.y.toFixed(1)}`;
  return d;
}

const UPPER_RIGHT_CURVES: { pts: Point[]; strokeWidth: number }[] = [
  {
    strokeWidth: 0.85,
    pts: [
      { x: 15, y: 28 },
      { x: 52, y: 98 },
      { x: 118, y: 154 },
      { x: 192, y: 204 },
      { x: 256, y: 252 },
      { x: 328, y: 268 },
      { x: 385, y: 230 },
    ],
  },
  {
    strokeWidth: 0.85,
    pts: [
      { x: 48, y: 18 },
      { x: 84, y: 86 },
      { x: 146, y: 138 },
      { x: 216, y: 182 },
      { x: 278, y: 228 },
      { x: 340, y: 244 },
      { x: 385, y: 205 },
    ],
  },
  {
    strokeWidth: 0.85,
    pts: [
      { x: 85, y: 10 },
      { x: 118, y: 74 },
      { x: 176, y: 120 },
      { x: 242, y: 158 },
      { x: 298, y: 200 },
      { x: 350, y: 216 },
      { x: 385, y: 175 },
    ],
  },
  {
    strokeWidth: 0.85,
    pts: [
      { x: 124, y: 4 },
      { x: 154, y: 60 },
      { x: 208, y: 102 },
      { x: 265, y: 135 },
      { x: 316, y: 172 },
      { x: 358, y: 186 },
      { x: 385, y: 150 },
    ],
  },
  {
    strokeWidth: 0.8,
    pts: [
      { x: 168, y: 0 },
      { x: 196, y: 48 },
      { x: 242, y: 84 },
      { x: 288, y: 108 },
      { x: 332, y: 142 },
      { x: 364, y: 152 },
      { x: 385, y: 120 },
    ],
  },
  {
    strokeWidth: 0.75,
    pts: [
      { x: 216, y: 0 },
      { x: 242, y: 36 },
      { x: 284, y: 65 },
      { x: 325, y: 95 },
      { x: 362, y: 115 },
    ],
  },
];

const LOWER_LEFT_CURVES: { pts: Point[]; strokeWidth: number }[] = [
  {
    strokeWidth: 0.85,
    pts: [
      { x: -10, y: 15 },
      { x: 56, y: 20 },
      { x: 112, y: 68 },
      { x: 125, y: 132 },
      { x: 152, y: 182 },
      { x: 134, y: 244 },
      { x: 64, y: 274 },
      { x: -10, y: 252 },
    ],
  },
  {
    strokeWidth: 0.85,
    pts: [
      { x: -10, y: 40 },
      { x: 46, y: 44 },
      { x: 92, y: 84 },
      { x: 106, y: 138 },
      { x: 128, y: 182 },
      { x: 112, y: 232 },
      { x: 52, y: 256 },
      { x: -10, y: 236 },
    ],
  },
  {
    strokeWidth: 0.85,
    pts: [
      { x: -10, y: 66 },
      { x: 36, y: 70 },
      { x: 72, y: 102 },
      { x: 84, y: 146 },
      { x: 104, y: 182 },
      { x: 90, y: 220 },
      { x: 38, y: 238 },
      { x: -10, y: 220 },
    ],
  },
  {
    strokeWidth: 0.8,
    pts: [
      { x: -10, y: 94 },
      { x: 26, y: 96 },
      { x: 52, y: 122 },
      { x: 62, y: 156 },
      { x: 78, y: 184 },
      { x: 66, y: 210 },
      { x: 26, y: 222 },
      { x: -10, y: 204 },
    ],
  },
  {
    strokeWidth: 0.75,
    pts: [
      { x: -10, y: 124 },
      { x: 18, y: 126 },
      { x: 34, y: 144 },
      { x: 42, y: 168 },
      { x: 52, y: 188 },
      { x: 42, y: 202 },
      { x: 14, y: 206 },
      { x: -10, y: 190 },
    ],
  },
];

const BOTTOM_RIGHT_CURVES: { pts: Point[]; strokeWidth: number }[] = [
  {
    strokeWidth: 0.8,
    pts: [
      { x: 10, y: 125 },
      { x: 82, y: 76 },
      { x: 158, y: 60 },
      { x: 236, y: 66 },
      { x: 304, y: 50 },
      { x: 365, y: 24 },
    ],
  },
  {
    strokeWidth: 0.8,
    pts: [
      { x: 55, y: 125 },
      { x: 118, y: 86 },
      { x: 182, y: 74 },
      { x: 248, y: 80 },
      { x: 310, y: 68 },
      { x: 365, y: 45 },
    ],
  },
  {
    strokeWidth: 0.75,
    pts: [
      { x: 105, y: 125 },
      { x: 158, y: 96 },
      { x: 212, y: 88 },
      { x: 266, y: 94 },
      { x: 318, y: 84 },
      { x: 365, y: 68 },
    ],
  },
  {
    strokeWidth: 0.7,
    pts: [
      { x: 155, y: 125 },
      { x: 198, y: 106 },
      { x: 244, y: 103 },
      { x: 288, y: 108 },
      { x: 328, y: 100 },
      { x: 365, y: 90 },
    ],
  },
];

function createState(curves: { pts: Point[]; strokeWidth: number }[]): CurveState[] {
  return curves.map((c) => ({
    base: c.pts,
    offsets: c.pts.map(() => ({ x: 0, y: 0 })),
    strokeWidth: c.strokeWidth,
    active: false,
  }));
}

export function TopographicContours() {
  const {
    clientX,
    clientY,
    smoothNormX,
    smoothNormY,
    isFinePointer,
    prefersReducedMotion,
  } = usePointerMotion();
  const { scrollY } = useScroll();

  const urSvgRef = useRef<SVGSVGElement | null>(null);
  const llSvgRef = useRef<SVGSVGElement | null>(null);
  const brSvgRef = useRef<SVGSVGElement | null>(null);

  const urPathsRef = useRef<(SVGPathElement | null)[]>([]);
  const llPathsRef = useRef<(SVGPathElement | null)[]>([]);
  const brPathsRef = useRef<(SVGPathElement | null)[]>([]);

  // Pointer-driven subtle depth parallax
  const urX = useTransform(smoothNormX, [-1, 1], [-8, 8]);
  const urY = useTransform(smoothNormY, [-1, 1], [-6, 6]);
  const llX = useTransform(smoothNormX, [-1, 1], [7, -7]);
  const llY = useTransform(smoothNormY, [-1, 1], [8, -8]);
  const brX = useTransform(smoothNormX, [-1, 1], [-5, 5]);
  const brY = useTransform(smoothNormY, [-1, 1], [-5, 5]);

  // Scroll-linked parallax at distinct speeds
  const urScrollY = useTransform(scrollY, [0, 800], [0, -58]);
  const llScrollY = useTransform(scrollY, [0, 800], [0, -36]);
  const brScrollY = useTransform(scrollY, [0, 800], [0, -24]);

  useEffect(() => {
    if (!isFinePointer) return;

    const clusters = [
      {
        svgRef: urSvgRef,
        pathsRef: urPathsRef,
        vbW: 380,
        vbH: 280,
        state: createState(UPPER_RIGHT_CURVES),
      },
      {
        svgRef: llSvgRef,
        pathsRef: llPathsRef,
        vbW: 240,
        vbH: 280,
        state: createState(LOWER_LEFT_CURVES),
      },
      {
        svgRef: brSvgRef,
        pathsRef: brPathsRef,
        vbW: 360,
        vbH: 120,
        state: createState(BOTTOM_RIGHT_CURVES),
      },
    ];

    const RADIUS = 135;
    const SIGMA_SQ = 2 * 56 * 56;
    const STRENGTH = 24;
    const LERP = 0.14;

    let rafId = 0;
    let running = false;

    const tick = () => {
      const px = clientX.get();
      const py = clientY.get();
      let anyClusterActive = false;

      for (const cluster of clusters) {
        const svg = cluster.svgRef.current;
        if (!svg) continue;

        const rect = svg.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        // Pointer in SVG viewBox coordinates
        const localX = ((px - rect.left) / rect.width) * cluster.vbW;
        const localY = ((py - rect.top) / rect.height) * cluster.vbH;

        for (let ci = 0; ci < cluster.state.length; ci++) {
          const curve = cluster.state[ci];
          let anyMoved = false;

          for (let pi = 0; pi < curve.base.length; pi++) {
            const pt = curve.base[pi];
            const off = curve.offsets[pi];

            const dx = pt.x - localX;
            const dy = pt.y - localY;
            const distSq = dx * dx + dy * dy;

            let targetX = 0;
            let targetY = 0;

            if (distSq < RADIUS * RADIUS && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const falloff = Math.exp(-distSq / SIGMA_SQ);
              const push = STRENGTH * falloff;
              targetX = (dx / dist) * push;
              targetY = (dy / dist) * push;
            }

            off.x += (targetX - off.x) * LERP;
            off.y += (targetY - off.y) * LERP;

            if (Math.abs(off.x) > 0.04 || Math.abs(off.y) > 0.04) {
              anyMoved = true;
            } else {
              off.x = 0;
              off.y = 0;
            }
          }

          if (anyMoved || curve.active) {
            const pathEl = cluster.pathsRef.current[ci];
            if (pathEl) {
              pathEl.setAttribute("d", toSmoothPath(curve.base, curve.offsets));
            }
            curve.active = anyMoved;
            if (anyMoved) anyClusterActive = true;
          }
        }
      }

      if (anyClusterActive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wakeUp = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", wakeUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", wakeUp);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, clientX, clientY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Upper-right topographic contour lines */}
      <motion.div
        style={{
          x: isFinePointer ? urX : 0,
          y: prefersReducedMotion ? 0 : urScrollY,
        }}
        initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-6 top-[9%] w-[200px] sm:w-[270px] lg:w-[340px]"
      >
        <motion.svg
          ref={urSvgRef}
          viewBox="0 0 380 280"
          fill="none"
          style={{ y: isFinePointer ? urY : 0 }}
          className="h-auto w-full opacity-65 overflow-visible"
        >
          {UPPER_RIGHT_CURVES.map((c, idx) => (
            <path
              key={idx}
              ref={(el) => {
                urPathsRef.current[idx] = el;
              }}
              d={toSmoothPath(c.pts)}
              stroke="#5A5951"
              strokeWidth={c.strokeWidth}
            />
          ))}
        </motion.svg>
      </motion.div>

      {/* Lower-left topographic contour lines */}
      <motion.div
        style={{
          x: isFinePointer ? llX : 0,
          y: prefersReducedMotion ? 0 : llScrollY,
        }}
        initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-4 top-[47%] w-[130px] sm:w-[175px] lg:w-[215px]"
      >
        <motion.svg
          ref={llSvgRef}
          viewBox="0 0 240 280"
          fill="none"
          style={{ y: isFinePointer ? llY : 0 }}
          className="h-auto w-full opacity-65 overflow-visible"
        >
          {LOWER_LEFT_CURVES.map((c, idx) => (
            <path
              key={idx}
              ref={(el) => {
                llPathsRef.current[idx] = el;
              }}
              d={toSmoothPath(c.pts)}
              stroke="#5A5951"
              strokeWidth={c.strokeWidth}
            />
          ))}
        </motion.svg>
      </motion.div>

      {/* Bottom-right subtle topographic contour lines */}
      <motion.div
        style={{
          x: isFinePointer ? brX : 0,
          y: prefersReducedMotion ? 0 : brScrollY,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="absolute -bottom-2 -right-4 w-[190px] sm:w-[270px] lg:w-[340px]"
      >
        <motion.svg
          ref={brSvgRef}
          viewBox="0 0 360 120"
          fill="none"
          style={{ y: isFinePointer ? brY : 0 }}
          className="h-auto w-full opacity-55 overflow-visible"
        >
          {BOTTOM_RIGHT_CURVES.map((c, idx) => (
            <path
              key={idx}
              ref={(el) => {
                brPathsRef.current[idx] = el;
              }}
              d={toSmoothPath(c.pts)}
              stroke="#5A5951"
              strokeWidth={c.strokeWidth}
            />
          ))}
        </motion.svg>
      </motion.div>
    </div>
  );
}
