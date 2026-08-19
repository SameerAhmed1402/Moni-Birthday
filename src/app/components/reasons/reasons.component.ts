import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

/**
 * "Reasons I Love You" — a grid of animated cards, one per reason.
 */
@Component({
  selector: 'app-reasons',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './reasons.component.html',
  styleUrl: './reasons.component.scss'
})
export class ReasonsComponent {
  @Input() reasons: string[] = [];

  pad(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
