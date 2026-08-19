import { Component, ViewChild, signal } from '@angular/core';
import { SITE_CONFIG } from './core/config/site-config';
import { ParticleFieldComponent } from './components/particle-field/particle-field.component';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { StoryComponent } from './components/story/story.component';
import { MemoriesComponent } from './components/memories/memories.component';
import { OpenWhenComponent } from './components/open-when/open-when.component';
import { ReasonsComponent } from './components/reasons/reasons.component';
import { SongComponent } from './components/song/song.component';
import { SurpriseComponent } from './components/surprise/surprise.component';
import { FinalComponent } from './components/final/final.component';

/**
 * Root component. Reads all content from SITE_CONFIG (the one file you
 * should need to edit — see src/app/core/config/site-config.ts) and
 * passes it down to each "chapter" component as @Input()s.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ParticleFieldComponent,
    NavComponent,
    HeroComponent,
    StoryComponent,
    MemoriesComponent,
    OpenWhenComponent,
    ReasonsComponent,
    SongComponent,
    SurpriseComponent,
    FinalComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly config = SITE_CONFIG;

  @ViewChild(ParticleFieldComponent) particleField?: ParticleFieldComponent;

  loading = signal(true);

  constructor() {
    // Simple loading-screen timing; feel free to hook this up to real
    // asset-preload logic instead.
    setTimeout(() => this.loading.set(false), 1800);
  }

  onGiftOpened(): void {
    this.particleField?.spawnHeartBurst();
  }
}
