import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { GalleryPhoto } from '../../core/config/site-config';

/**
 * Lightbox modal for the memories gallery. Shows the full image,
 * caption, and date. Closes on backdrop click or Escape.
 */
@Component({
  selector: 'app-photo-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-modal.component.html',
  styleUrl: './photo-modal.component.scss'
})
export class PhotoModalComponent {
  @Input() photo: GalleryPhoto | null = null;
  @Output() closed = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.photo) this.close();
  }

  close(): void {
    this.closed.emit();
  }
}
