import { Component, Input } from '@angular/core';

/**
 * Full-screen landing section: "Hey Birthday Girl" + the button that
 * kicks off the scroll journey through the rest of the page.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  @Input() girlfriendName = '';

  scrollToStory(): void {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  }
}
