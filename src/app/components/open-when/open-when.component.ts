import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { OpenWhenCard } from '../../core/config/site-config';

interface OpenWhenState extends OpenWhenCard {
  opened: boolean;
}

/**
 * "Open When..." — envelope cards that flip open on click to reveal
 * a hidden personal message. Each card tracks its own opened state.
 */
@Component({
  selector: 'app-open-when',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './open-when.component.html',
  styleUrl: './open-when.component.scss'
})
export class OpenWhenComponent {
  private _cards: OpenWhenState[] = [];

  @Input()
  set cards(value: OpenWhenCard[]) {
    this._cards = value.map((c) => ({ ...c, opened: false }));
  }
  get cards(): OpenWhenState[] {
    return this._cards;
  }

  toggle(card: OpenWhenState): void {
    card.opened = !card.opened;
  }
}
