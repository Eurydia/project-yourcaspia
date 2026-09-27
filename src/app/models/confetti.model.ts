export type ConfettiShape = "square" | "wide" | "tall";

export interface ConfettiPiece {
  x: number;
  startY: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  rotation: number;
  color: string;
  shape: ConfettiShape;
}

export interface ConfettiBurst {
  id: number;
  pieces: ConfettiPiece[];
}
