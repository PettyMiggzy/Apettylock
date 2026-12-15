"use client";

import { useEffect, useState } from "react";

export type KeyholeMood = "idle" | "talking" | "happy";

// The neon keyhole from the sign, drawn as glowing tubes so it can move:
// the open eye glances around and blinks, the other one winks, and a smile lights up when it talks.
export default function Keyhole({
  mood = "idle",
  className = "",
  still = false,
}: {
  mood?: KeyholeMood;
  className?: string;
  still?: boolean;
}) {
  const [look, setLook] = useState(0); // pupil x offset
  const [blink, setBlink] = useState(false);
  const [wink, setWink] = useState(true); // left eye closed = winking (like the sign)

  useEffect(() => {
    if (still) return;
    const looks = [0, -5, 0, 5, 0, -3];
    let i = 0;
    const lookT = setInterval(() => setLook(looks[++i % looks.length]), 1600);
    const blinkT = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3700);
    // every so often it opens both eyes, then winks again
    const winkT = setInterval(() => {
      setWink(false);
      setTimeout(() => setWink(true), 1100);
    }, 7300);
    return () => {
      clearInterval(lookT);
      clearInterval(blinkT);
      clearInterval(winkT);
    };
  }, [still]);

  const pink = "#ff2d95";
  const blue = "#3d8bff";
  const tube = (color: string, w = 5) => ({
    stroke: color,
    strokeWidth: w,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  });
  const talking = mood === "talking";
  const happy = mood === "happy";

  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label="Petty, the winking neon keyhole">
      <defs>
        <filter id="kh-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="b1" />
          <feGaussianBlur stdDeviation="9" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#kh-glow)" className={still ? "" : "flicker"}>
        {/* keyhole outline, double tube like the sign */}
        <path
          d="M100 12 a62 62 0 0 1 36 112 L160 226 H40 L64 124 A62 62 0 0 1 100 12 Z"
          {...tube(pink, 6)}
        />
        <path
          d="M100 22 a52 52 0 0 1 28 96 L148 216 H52 L72 118 A52 52 0 0 1 100 22 Z"
          {...tube("#ffb3dc", 2)}
          opacity="0.75"
        />
      </g>

      <g filter="url(#kh-glow)">
        {/* left eye: winking line with lashes, or open when it stops winking */}
        {wink ? (
          <g>
            <path d="M56 74 q14 9 28 0" {...tube(blue, 4)} />
            <path d="M60 79 l-4 6 M70 82 l0 7 M80 79 l4 6" {...tube(blue, 3)} />
          </g>
        ) : (
          <g>
            <path d="M54 74 q16 -15 32 0 q-16 15 -32 0 Z" {...tube(blue, 4)} />
            <circle cx={70 + look} cy="74" r="5" fill={pink} />
          </g>
        )}

        {/* right eye: open, glancing around, blinking */}
        {blink ? (
          <path d="M114 74 q16 9 32 0" {...tube(blue, 4)} />
        ) : (
          <g>
            <path d="M114 74 q16 -16 32 0 q-16 16 -32 0 Z" {...tube(blue, 4)} />
            <circle cx={130 + look} cy="74" r="7" {...tube(blue, 3)} />
            <circle cx={130 + look} cy="74" r="2.6" fill={pink} />
            <path d="M118 62 l-3 -6 M126 58 l-1 -7 M134 58 l1 -7 M142 62 l3 -6" {...tube(blue, 3)} />
          </g>
        )}

        {/* smile only lights up when Petty talks or is happy */}
        {(talking || happy) && (
          <path
            d={happy ? "M78 100 q22 18 44 0" : "M84 100 q16 10 32 0"}
            {...tube(pink, 4)}
            className={talking ? "talk" : ""}
          />
        )}
      </g>
      <style>{`
        @keyframes talk { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(0.35); } }
        .talk { transform-box: fill-box; transform-origin: center top; animation: talk 0.32s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .talk { animation: none; } }
      `}</style>
    </svg>
  );
}
