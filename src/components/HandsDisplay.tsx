"use client";

import { Finger, FINGER_COLORS } from "@/lib/fingerMap";

interface HandsDisplayProps {
  activeFinger: Finger | null;
}

const FINGERS_LEFT: { id: Finger; label: string; cx: number; cy: number; rx: number; ry: number; angle: number }[] = [
  { id: "left-pinky",   label: "Mínimo",     cx: 60,  cy: 90,  rx: 14, ry: 38, angle: -15 },
  { id: "left-ring",    label: "Anelar",     cx: 95,  cy: 72,  rx: 14, ry: 42, angle: -5  },
  { id: "left-middle",  label: "Médio",      cx: 130, cy: 65,  rx: 14, ry: 45, angle: 5   },
  { id: "left-index",   label: "Indicador",  cx: 163, cy: 75,  rx: 14, ry: 42, angle: 10  },
  { id: "left-thumb",   label: "Polegar",    cx: 38,  cy: 155, rx: 18, ry: 28, angle: 45  },
];

const FINGERS_RIGHT: { id: Finger; label: string; cx: number; cy: number; rx: number; ry: number; angle: number }[] = [
  { id: "right-index",  label: "Indicador",  cx: 57,  cy: 75,  rx: 14, ry: 42, angle: -10 },
  { id: "right-middle", label: "Médio",      cx: 90,  cy: 65,  rx: 14, ry: 45, angle: -5  },
  { id: "right-ring",   label: "Anelar",     cx: 125, cy: 72,  rx: 14, ry: 42, angle: 5   },
  { id: "right-pinky",  label: "Mínimo",     cx: 160, cy: 90,  rx: 14, ry: 38, angle: 15  },
  { id: "right-thumb",  label: "Polegar",    cx: 182, cy: 155, rx: 18, ry: 28, angle: -45 },
];

function Hand({
  fingers,
  activeFinger,
  palmX,
  palmY,
  palmW,
  palmH,
}: {
  fingers: typeof FINGERS_LEFT;
  activeFinger: Finger | null;
  palmX: number;
  palmY: number;
  palmW: number;
  palmH: number;
}) {
  return (
    <g>
      {/* Palm */}
      <rect
        x={palmX} y={palmY} width={palmW} height={palmH} rx={18}
        fill="#f5d0a9" stroke="#c4935a" strokeWidth={2}
      />
      {/* Fingers */}
      {fingers.map((f) => {
        const isActive = activeFinger === f.id;
        const color = isActive ? FINGER_COLORS[f.id] : "#f5d0a9";
        const strokeColor = isActive ? FINGER_COLORS[f.id] : "#c4935a";
        return (
          <g key={f.id} transform={`rotate(${f.angle}, ${f.cx}, ${f.cy + f.ry})`}>
            <ellipse
              cx={f.cx} cy={f.cy}
              rx={f.rx} ry={f.ry}
              fill={color}
              stroke={strokeColor}
              strokeWidth={2}
              style={{ transition: "fill 0.15s, stroke 0.15s" }}
            />
            {isActive && (
              <ellipse
                cx={f.cx} cy={f.cy - f.ry + 12}
                rx={f.rx - 4} ry={8}
                fill="white" opacity={0.4}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

export default function HandsDisplay({ activeFinger }: HandsDisplayProps) {
  return (
    <div className="flex justify-center gap-8 select-none">
      {/* Left hand */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs text-gray-400 uppercase tracking-wider">Mão Esquerda</span>
        <svg width="220" height="200" viewBox="0 0 220 200">
          <Hand
            fingers={FINGERS_LEFT}
            activeFinger={activeFinger}
            palmX={30} palmY={130} palmW={160} palmH={60}
          />
        </svg>
      </div>

      {/* Right hand */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs text-gray-400 uppercase tracking-wider">Mão Direita</span>
        <svg width="220" height="200" viewBox="0 0 220 200">
          <Hand
            fingers={FINGERS_RIGHT}
            activeFinger={activeFinger}
            palmX={30} palmY={130} palmW={160} palmH={60}
          />
        </svg>
      </div>
    </div>
  );
}
