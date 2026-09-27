import { Injectable } from "@angular/core";
import type { ConfettiPiece, ConfettiShape } from "../models/confetti.model";

@Injectable({ providedIn: "root" })
export class ConfettiService {
  private readonly colors = [
    "#d7a2af",
    "#e8c5cb",
    "#f8f2e6",
    "#b8c1a0",
    "#829b7a",
    "#c7aa77",
  ];
  private readonly shapes: ConfettiShape[] = ["square", "wide", "tall"];

  createBurst(): ConfettiPiece[] {
    const pieceCount = 64 + Math.floor(Math.random() * 29);

    return Array.from({ length: pieceCount }, () => ({
      x: 2 + Math.random() * 96,
      startY: -18 + Math.random() * 16,
      size: 4 + Math.random() * 7,
      delay: Math.random() * 0.55,
      duration: 2.8 + Math.random() * 2.9,
      drift: -150 + Math.random() * 300,
      rotation: (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 720),
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      shape: this.shapes[Math.floor(Math.random() * this.shapes.length)],
    }));
  }
}
