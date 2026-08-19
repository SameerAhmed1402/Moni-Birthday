import { CommonModule } from '@angular/common';
import { Component, HostListener, Input, signal } from '@angular/core';

/**
 * Fixed navigation bar: transparent over the hero, solid once scrolled.
 * Collapses to a hamburger + slide-in panel on mobile.
 */
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  @Input() brand = 'for you';

  readonly links = [
    { label: 'Home', href: '#hero' },
    { label: 'Our Story', href: '#story' },
    { label: 'Memories', href: '#memories' },
    { label: 'Open When', href: '#openwhen' },
    { label: 'Reasons', href: '#reasons' },
    { label: 'Our Song', href: '#song' },
    { label: 'Surprise', href: '#surprise' }
  ];

  scrolled = signal(false);
  menuOpen = signal(false);
  musicPlaying = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > window.innerHeight * 0.7);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleMusic(): void {
    this.musicPlaying.update((v) => !v);
    // Wire this up to a real <audio> element / AudioService if you add
    // a background ambient track separate from "Our Song".
  }
}
