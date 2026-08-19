import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { TimelineEntry } from '../../core/config/site-config';

/**
 * "Our Story" — a vertical timeline of relationship milestones.
 * Each entry fades in as it scrolls into view (see RevealOnScrollDirective).
 */
@Component({
  selector: 'app-story',
  standalone: true,
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './story.component.html',
  styleUrl: './story.component.scss'
})
export class StoryComponent {
  @Input() entries: TimelineEntry[] = [];
}
