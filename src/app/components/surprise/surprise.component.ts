import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

/**
 * "Interactive Surprise" — a starry-night moment that reveals an
 * emotional one-line message when clicked.
 */
@Component({
  selector: 'app-surprise',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './surprise.component.html',
  styleUrl: './surprise.component.scss'
})
export class SurpriseComponent {
  @Input() message = '';

  revealed = signal(false);

  reveal(): void {
    this.revealed.set(true);
  }
}
