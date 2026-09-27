import { ChangeDetectionStrategy, Component } from "@angular/core";

type Spray = "a" | "b";

interface LavenderStemSpec {
  x: number;
  y: number;
  bend: number;
  size: number;
  turn: number;
  spray: Spray;
  middle?: boolean;
  front?: boolean;
}

const lavenderArrangement: LavenderStemSpec[] = [
  { x: 346, y: 226, bend: -9, size: 0.78, turn: -8, spray: "b" },
  { x: 430, y: 234, bend: 6, size: 0.76, turn: 8, spray: "a" },
  { x: 296, y: 327, bend: -13, size: 0.71, turn: -12, spray: "a" },
  { x: 505, y: 346, bend: 13, size: 0.7, turn: 13, spray: "b" },
  { x: 377, y: 231, bend: -2, size: 0.77, turn: -3, spray: "a", middle: true },
  { x: 480, y: 295, bend: 11, size: 0.69, turn: 11, spray: "b", middle: true },
  {
    x: 318,
    y: 344,
    bend: -10,
    size: 0.68,
    turn: -10,
    spray: "b",
    middle: true,
  },
  { x: 456, y: 390, bend: 8, size: 0.65, turn: 9, spray: "a", middle: true },
  { x: 354, y: 417, bend: -6, size: 0.66, turn: -6, spray: "a", middle: true },
  { x: 489, y: 453, bend: 11, size: 0.59, turn: 11, spray: "b", middle: true },
  { x: 390, y: 239, bend: -1, size: 0.76, turn: -2, spray: "b", front: true },
  { x: 282, y: 329, bend: -13, size: 0.7, turn: -13, spray: "a", front: true },
  { x: 538, y: 336, bend: 14, size: 0.7, turn: 14, spray: "b", front: true },
  { x: 316, y: 377, bend: -10, size: 0.67, turn: -11, spray: "b", front: true },
  { x: 489, y: 376, bend: 11, size: 0.64, turn: 11, spray: "a", front: true },
  { x: 298, y: 484, bend: -11, size: 0.64, turn: -11, spray: "a", front: true },
  { x: 443, y: 489, bend: 7, size: 0.62, turn: 8, spray: "b", front: true },
  { x: 393, y: 448, bend: -1, size: 0.53, turn: -2, spray: "a", front: true },
  { x: 354, y: 249, bend: -8, size: 0.68, turn: -7, spray: "a", front: true },
  { x: 421, y: 253, bend: 4, size: 0.69, turn: 5, spray: "b", middle: true },
  { x: 274, y: 405, bend: -14, size: 0.72, turn: -14, spray: "b", front: true },
  { x: 516, y: 400, bend: 14, size: 0.72, turn: 14, spray: "a", front: true },
  { x: 349, y: 466, bend: -7, size: 0.68, turn: -8, spray: "b", front: true },
  { x: 471, y: 465, bend: 10, size: 0.68, turn: 10, spray: "a", front: true },
  { x: 403, y: 429, bend: 1, size: 0.61, turn: 2, spray: "b", middle: true },
  { x: 471, y: 331, bend: 10, size: 0.63, turn: 9, spray: "a", middle: true },
];

const lavenderStems = lavenderArrangement.map((stem, id) => {
  const rootX = 389 + (id % 6) * 4;
  const reach = stem.x - 400;
  const lowerX = rootX + reach * 0.19 + stem.bend;
  const upperX = stem.x - reach * 0.16 - stem.bend * 0.25;

  return {
    id,
    path: `M ${rootX} 754 C ${lowerX.toFixed(1)} ${630 + (id % 4) * 7} ${upperX.toFixed(1)} ${stem.y + 105} ${stem.x} ${stem.y}`,
    transform: `translate(${stem.x} ${stem.y}) rotate(${stem.turn}) scale(${stem.size})`,
    spray: stem.spray,
    middle: !!stem.middle,
    front: !!stem.front,
    width: 2 + (id % 3) * 0.22,
  };
});

interface Petal {
  id: number;
  transform: string;
}

function makeRing(
  count: number,
  radius: number,
  phase: number,
  size: number,
): Petal[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    transform: (() => {
      const angle = (id * 360) / count + phase + Math.sin(id * 2.37) * 2.5;
      const reach = radius + Math.sin(id * 4.13) * 3;
      const radians = (angle * Math.PI) / 180;
      const x = Math.sin(radians) * reach;
      const y = -Math.cos(radians) * reach;
      const scale = size * (1 + Math.sin(id * 3.17) * 0.07);
      return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scale.toFixed(3)})`;
    })(),
  }));
}

@Component({
  selector: "app-bouquet",
  standalone: true,
  templateUrl: "./bouquet.component.html",
  styleUrl: "./bouquet.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BouquetComponent {
  readonly lavenderStems = lavenderStems;
  readonly backSprays = lavenderStems.filter(
    (stem) => !stem.middle && !stem.front,
  );
  readonly middleSprays = lavenderStems.filter((stem) => stem.middle);
  readonly frontSprays = lavenderStems.filter((stem) => stem.front);
  readonly guardPetals = makeRing(34, 66, 0, 1);
  readonly outerPetals = makeRing(38, 60, 5, 0.96);
  readonly middlePetals = makeRing(33, 43, 0, 0.91);
  readonly innerPetals = makeRing(29, 27, 6, 0.9);
  readonly crownPetals = makeRing(22, 14, 0, 0.82);
  readonly heartPetals = makeRing(14, 5, 9, 0.62);
}
