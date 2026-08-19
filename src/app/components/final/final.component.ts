import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, signal } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

const CONFETTI_COLORS = ['#f0b8c9', '#d3ab6d', '#e8cf9c', '#5c1f34', '#f8f1e6'];

/**
 * "Final Birthday Surprise" — the last full-screen section. Clicking
 * "Open Me" triggers confetti (rendered here) and asks the parent
 * (via giftOpened) to trigger a heart burst from the shared particle field.
 */
@Component({
  selector: 'app-final',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './final.component.html',
  styleUrl: './final.component.scss'
})
export class FinalComponent {
  @Input() message = '';
  @Input() finalPhoto = '';
  @Output() giftOpened = new EventEmitter<void>();

  @ViewChild('confettiLayer', { static: true }) confettiLayer!: ElementRef<HTMLDivElement>;

  opened = signal(false);

  open(): void {
    this.opened.set(true);
    this.launchConfetti();
    this.giftOpened.emit();
  }

  private launchConfetti(count = 70): void {
    const layer = this.confettiLayer.nativeElement;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const c = document.createElement('div');
        c.className = 'confetto';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.width = `${6 + Math.random() * 6}px`;
        c.style.height = `${10 + Math.random() * 8}px`;
        c.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        c.style.opacity = '0.9';

        const duration = 2.6 + Math.random() * 1.8;
        c.animate(
          [
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(105vh) rotate(${360 + Math.random() * 360}deg)`, opacity: 0.9 }
          ],
          { duration: duration * 1000, easing: 'cubic-bezier(.25,.46,.45,.94)' }
        );

        layer.appendChild(c);
        setTimeout(() => c.remove(), duration * 1000);
      }, i * 22);
    }
  }
}
