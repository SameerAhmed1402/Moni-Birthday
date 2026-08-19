import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

/**
 * Ambient background layer: drifting stars + floating hearts.
 * Mounted once in AppComponent, sits behind every section (position: fixed).
 */
@Component({
  selector: 'app-particle-field',
  standalone: true,
  templateUrl: './particle-field.component.html',
  styleUrl: './particle-field.component.scss'
})
export class ParticleFieldComponent implements AfterViewInit, OnDestroy {
  @ViewChild('field', { static: true }) fieldRef!: ElementRef<HTMLDivElement>;

  private intervalId?: ReturnType<typeof setInterval>;

  ngAfterViewInit(): void {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => this.spawnParticle(), i * 100);
    }
    this.intervalId = setInterval(() => this.spawnParticle(), 500);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  /** Public so other components (e.g. the final surprise) can trigger a heart burst. */
  spawnHeartBurst(count = 24): void {
    for (let i = 0; i < count; i++) {
      setTimeout(() => this.spawnParticle(true), i * 40);
    }
  }

  private spawnParticle(burst = false): void {
    const field = this.fieldRef.nativeElement;
    const isHeart = burst || Math.random() < 0.35;

    const p = document.createElement('div');
    p.className = 'particle ' + (isHeart ? 'heart' : 'star');

    const drift = Math.random() * 80 - 40;
    p.style.setProperty('--drift', `${drift}px`);

    const duration = isHeart ? (burst ? 5 + Math.random() * 3 : 10 + Math.random() * 8) : 4 + Math.random() * 4;
    p.style.animationDuration = `${duration}s`;

    if (isHeart) {
      p.textContent = '\u2764';
      p.style.left = (burst ? 40 + Math.random() * 20 : Math.random() * 100) + 'vw';
      p.style.bottom = burst ? '20vh' : '-5vh';
      if (burst) p.style.fontSize = `${14 + Math.random() * 14}px`;
    } else {
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = Math.random() * 100 + 'vh';
    }

    field.appendChild(p);
    setTimeout(() => p.remove(), duration * 1000 + 200);
  }
}
