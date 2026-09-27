import {
  type AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  HostListener,
  output,
  ViewChild,
} from "@angular/core";

@Component({
  selector: "app-letter-card",
  standalone: true,
  templateUrl: "./letter-card.component.html",
  styleUrl: "./letter-card.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LetterCardComponent implements AfterViewInit {
  @ViewChild("letter") private letter?: ElementRef<HTMLElement>;
  readonly closed = output<void>();

  ngAfterViewInit(): void {
    this.letter?.nativeElement.focus();
  }

  @HostListener("document:keydown", ["$event"])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape") this.closed.emit();
    if (event.key === "Tab") {
      event.preventDefault();
      this.letter?.nativeElement.focus();
    }
  }
}
