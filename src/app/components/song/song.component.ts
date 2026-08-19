import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild, signal } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SongConfig } from '../../core/config/site-config';

/**
 * "Our Song" — vinyl + play button + animated visualizer.
 * If song.songSrc is empty, the button still animates (silent no-op)
 * so the section still feels alive before you wire up a real MP3.
 */
@Component({
  selector: 'app-song',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './song.component.html',
  styleUrl: './song.component.scss'
})
export class SongComponent {
  @Input() song!: SongConfig;
  @ViewChild('audioEl') audioEl!: ElementRef<HTMLAudioElement>;

  playing = signal(false);

  toggle(): void {
    if (!this.song.songSrc) {
      this.playing.update((v) => !v);
      return;
    }
    const audio = this.audioEl.nativeElement;
    if (audio.paused) {
      audio.play();
      this.playing.set(true);
    } else {
      audio.pause();
      this.playing.set(false);
    }
  }
}
