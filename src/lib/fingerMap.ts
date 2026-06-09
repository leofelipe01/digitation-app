export type Finger =
  | "left-pinky"
  | "left-ring"
  | "left-middle"
  | "left-index"
  | "left-thumb"
  | "right-thumb"
  | "right-index"
  | "right-middle"
  | "right-ring"
  | "right-pinky";

export type FingerInfo = {
  finger: Finger;
  hand: "left" | "right";
  label: string;
  color: string;
};

export const FINGER_COLORS: Record<Finger, string> = {
  "left-pinky":   "#ef4444",
  "left-ring":    "#f97316",
  "left-middle":  "#eab308",
  "left-index":   "#22c55e",
  "left-thumb":   "#6b7280",
  "right-thumb":  "#6b7280",
  "right-index":  "#3b82f6",
  "right-middle": "#8b5cf6",
  "right-ring":   "#ec4899",
  "right-pinky":  "#14b8a6",
};

export const FINGER_LABELS: Record<Finger, string> = {
  "left-pinky":   "Mínimo Esq.",
  "left-ring":    "Anelar Esq.",
  "left-middle":  "Médio Esq.",
  "left-index":   "Indicador Esq.",
  "left-thumb":   "Polegar Esq.",
  "right-thumb":  "Polegar Dir.",
  "right-index":  "Indicador Dir.",
  "right-middle": "Médio Dir.",
  "right-ring":   "Anelar Dir.",
  "right-pinky":  "Mínimo Dir.",
};

// QWERTY layout finger map
export const QWERTY_FINGER_MAP: Record<string, Finger> = {
  // Row 1 (numbers)
  "`": "left-pinky", "1": "left-pinky", "2": "left-ring", "3": "left-middle",
  "4": "left-index", "5": "left-index", "6": "right-index", "7": "right-index",
  "8": "right-middle", "9": "right-ring", "0": "right-pinky", "-": "right-pinky",
  "=": "right-pinky",

  // Row 2 (QWERTY)
  "q": "left-pinky", "w": "left-ring", "e": "left-middle", "r": "left-index",
  "t": "left-index", "y": "right-index", "u": "right-index", "i": "right-middle",
  "o": "right-ring", "p": "right-pinky", "[": "right-pinky", "]": "right-pinky",
  "\\": "right-pinky",

  // Row 3 (home row)
  "a": "left-pinky", "s": "left-ring", "d": "left-middle", "f": "left-index",
  "g": "left-index", "h": "right-index", "j": "right-index", "k": "right-middle",
  "l": "right-ring", ";": "right-pinky", "'": "right-pinky",

  // Row 4
  "z": "left-pinky", "x": "left-ring", "c": "left-middle", "v": "left-index",
  "b": "left-index", "n": "right-index", "m": "right-index", ",": "right-middle",
  ".": "right-ring", "/": "right-pinky",

  // Space
  " ": "left-thumb",
};

// ABNT2 specific overrides
export const ABNT2_FINGER_MAP: Record<string, Finger> = {
  ...QWERTY_FINGER_MAP,
  "ç": "right-pinky",
  "~": "right-pinky",
  "´": "right-pinky",
  "^": "right-pinky",
  "ã": "right-pinky",
  "õ": "right-pinky",
  "á": "right-pinky",
  "é": "right-middle",
  "ê": "right-middle",
  "à": "right-pinky",
  "ú": "right-pinky",
  "ó": "right-ring",
  "í": "right-middle",
};

export function getFingerForKey(char: string, layout: "qwerty" | "abnt2"): FingerInfo | null {
  const map = layout === "abnt2" ? ABNT2_FINGER_MAP : QWERTY_FINGER_MAP;
  const key = char.toLowerCase();
  const finger = map[key];
  if (!finger) return null;
  return {
    finger,
    hand: finger.startsWith("left") ? "left" : "right",
    label: FINGER_LABELS[finger],
    color: FINGER_COLORS[finger],
  };
}
