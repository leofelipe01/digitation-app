"use client";

import { FINGER_COLORS, QWERTY_FINGER_MAP, ABNT2_FINGER_MAP } from "@/lib/fingerMap";

const ROWS_QWERTY = [
  ["`","1","2","3","4","5","6","7","8","9","0","-","="],
  ["q","w","e","r","t","y","u","i","o","p","[","]"],
  ["a","s","d","f","g","h","j","k","l",";","'"],
  ["z","x","c","v","b","n","m",",",".","/"],
];

const ROWS_ABNT2 = [
  ["'","1","2","3","4","5","6","7","8","9","0","-","="],
  ["q","w","e","r","t","y","u","i","o","p","´","["],
  ["a","s","d","f","g","h","j","k","l","ç","~"],
  ["z","x","c","v","b","n","m",",",".",";"],
];

interface KeyboardDisplayProps {
  activeKey: string | null;
  layout: "qwerty" | "abnt2";
}

export default function KeyboardDisplay({ activeKey, layout }: KeyboardDisplayProps) {
  const rows = layout === "abnt2" ? ROWS_ABNT2 : ROWS_QWERTY;
  const map = layout === "abnt2" ? ABNT2_FINGER_MAP : QWERTY_FINGER_MAP;

  return (
    <div className="flex flex-col items-center gap-1 p-3 bg-gray-800 rounded-xl border border-gray-700">
      {rows.map((row, ri) => (
        <div key={ri} className="flex gap-1" style={{ marginLeft: `${ri * 12}px` }}>
          {row.map((key) => {
            const isActive = activeKey?.toLowerCase() === key;
            const finger = map[key];
            const fingerColor = finger ? FINGER_COLORS[finger] : "#374151";
            return (
              <div
                key={key}
                className="w-9 h-9 rounded-md flex items-center justify-center text-xs font-bold uppercase border-b-2 transition-all duration-100"
                style={{
                  backgroundColor: isActive ? fingerColor : "#1f2937",
                  borderColor: isActive ? fingerColor : "#374151",
                  color: isActive ? "white" : fingerColor,
                  transform: isActive ? "translateY(2px)" : "translateY(0)",
                  boxShadow: isActive ? "none" : `0 2px 0 ${fingerColor}55`,
                }}
              >
                {key}
              </div>
            );
          })}
        </div>
      ))}
      {/* Space bar */}
      <div className="flex gap-1 mt-1">
        <div
          className="h-8 rounded-md flex items-center justify-center text-xs font-bold transition-all duration-100 border-b-2"
          style={{
            width: "280px",
            backgroundColor: activeKey === " " ? FINGER_COLORS["left-thumb"] : "#1f2937",
            borderColor: activeKey === " " ? FINGER_COLORS["left-thumb"] : "#374151",
            color: activeKey === " " ? "white" : "#9ca3af",
            transform: activeKey === " " ? "translateY(2px)" : "translateY(0)",
          }}
        >
          ESPAÇO
        </div>
      </div>
    </div>
  );
}
