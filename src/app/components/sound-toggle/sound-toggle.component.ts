import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { SiteSoundService } from "../../services/site-sound.service";

@Component({
  selector: "app-sound-toggle",
  standalone: true,
  templateUrl: "./sound-toggle.component.html",
  styleUrl: "./sound-toggle.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SoundToggleComponent {
  protected readonly sound = inject(SiteSoundService);
}
