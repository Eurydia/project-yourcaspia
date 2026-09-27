import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  inject,
  type OnDestroy,
  signal,
  ViewChild,
} from "@angular/core";
import { BouquetComponent } from "./components/bouquet/bouquet.component";
import { ConfettiLayerComponent } from "./components/confetti-layer/confetti-layer.component";
import { LetterCardComponent } from "./components/letter-card/letter-card.component";
import { SoundToggleComponent } from "./components/sound-toggle/sound-toggle.component";
import type { ConfettiBurst } from "./models/confetti.model";
import { ConfettiService } from "./services/confetti.service";
import { SiteSoundService } from "./services/site-sound.service";

@Component({
  selector: "app-root",
  imports: [
    BouquetComponent,
    ConfettiLayerComponent,
    LetterCardComponent,
    SoundToggleComponent,
  ],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnDestroy {
  @ViewChild("flowerButton")
  private flowerButton?: ElementRef<HTMLButtonElement>;

  private readonly confetti = inject(ConfettiService);
  private readonly sound = inject(SiteSoundService);
  private readonly burstTimers: Array<ReturnType<typeof setTimeout>> = [];
  private nextBurstId = 0;

  readonly presses = signal(0);
  readonly letterOpen = signal(false);
  readonly bursts = signal<ConfettiBurst[]>([]);
  readonly bouncePhase = signal<"a" | "b" | null>(null);
  readonly swayDirection = signal<"left" | "right">("left");

  pressFlower(): void {
    if (this.letterOpen()) return;

    this.swayDirection.set(Math.random() < 0.5 ? "left" : "right");
    this.bouncePhase.update((phase) => (phase === "a" ? "b" : "a"));
    this.sound.playHooray();
    const burstId = this.nextBurstId++;
    this.bursts.update((bursts) => [
      ...bursts,
      { id: burstId, pieces: this.confetti.createBurst() },
    ]);
    this.burstTimers.push(
      setTimeout(() => {
        this.bursts.update((bursts) =>
          bursts.filter(({ id }) => id !== burstId),
        );
      }, 6500),
    );

    const count = Math.min(5, this.presses() + 1);
    this.presses.set(count);
    if (count === 5) this.letterOpen.set(true);
  }

  closeLetter(): void {
    this.letterOpen.set(false);
    this.presses.set(0);
    queueMicrotask(() => this.flowerButton?.nativeElement.focus());
  }

  ngOnDestroy(): void {
    this.burstTimers.forEach(clearTimeout);
  }
}
