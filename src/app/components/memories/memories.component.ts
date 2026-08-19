import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { GalleryPhoto } from '../../core/config/site-config';
import { PhotoModalComponent } from '../photo-modal/photo-modal.component';

/**
 * "Our Memories" — responsive photo grid. Clicking a photo opens
 * the shared PhotoModalComponent as a lightbox.
 */
@Component({
  selector: 'app-memories',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective, PhotoModalComponent],
  templateUrl: './memories.component.html',
  styleUrl: './memories.component.scss'
})
export class MemoriesComponent {
  @Input() photos: GalleryPhoto[] = [];

  activePhoto = signal<GalleryPhoto | null>(null);

  open(photo: GalleryPhoto): void {
    this.activePhoto.set(photo);
  }

  close(): void {
    this.activePhoto.set(null);
  }
}
