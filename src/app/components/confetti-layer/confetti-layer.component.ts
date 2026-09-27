import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import type { ConfettiBurst } from "../../models/confetti.model";

@Component({
  selector: "app-confetti-layer",
  standalone: true,
  templateUrl: "./confetti-layer.component.html",
  styleUrl: "./confetti-layer.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfettiLayerComponent {
  readonly bursts = input<readonly ConfettiBurst[]>([]);
}
