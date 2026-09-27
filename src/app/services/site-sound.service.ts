import { Injectable, type OnDestroy, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class SiteSoundService implements OnDestroy {
  readonly muted = signal(false);

  private readonly cheerAudio =
    typeof Audio === "undefined"
      ? null
      : Object.assign(new Audio("audio/group-yay-cheer.mp3"), {
          preload: "auto",
        });
  private readonly activeEffects = new Set<HTMLAudioElement>();

  toggleMuted(): void {
    this.muted.update((muted) => !muted);
    if (this.muted()) {
      this.activeEffects.forEach((audio) => {
        audio.pause();
      });
      this.activeEffects.clear();
    }
  }

  playHooray(): void {
    if (this.muted() || !this.cheerAudio) return;

    const audio = this.cheerAudio.cloneNode() as HTMLAudioElement;
    audio.volume = 0.9;
    this.activeEffects.add(audio);
    audio.addEventListener("ended", () => this.activeEffects.delete(audio), {
      once: true,
    });
    void audio.play().catch(() => this.activeEffects.delete(audio));
  }

  ngOnDestroy(): void {
    this.activeEffects.forEach((audio) => {
      audio.pause();
    });
    this.activeEffects.clear();
  }
}
