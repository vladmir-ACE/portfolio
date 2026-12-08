import { Component, DestroyRef, inject, signal } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SiteService } from '../../shared/site.service';

@Component({
  selector: 'vlad-hero',
  imports: [I18NextModule, RevealDirective],
  template: `
    <div class="wrap hero">
      <div class="meta mono muted">
        <span class="status"><i class="dot"></i>{{ 'hero.status' | i18nextEager }}</span>
        <span>{{ 'hero.location' | i18nextEager }} · {{ time() }} GMT</span>
      </div>

      <div class="grid">
        <div>
          <h1 vladReveal>Software Engineer<br /><em>full-stack,</em> web<br />&amp; mobile.</h1>
          <p class="lead" vladReveal>
            {{ 'hero.lead1' | i18nextEager }} <b>Kernel</b>{{ 'hero.lead2' | i18nextEager }}
          </p>
          <div class="cta" vladReveal>
            <a class="btn solid" href="#projects" (click)="site.scrollTo('projects', $event)">{{ 'hero.ctaProjects' | i18nextEager }}</a>
            <a class="btn" href="#contact" (click)="site.scrollTo('contact', $event)">{{ 'hero.ctaContact' | i18nextEager }}</a>
          </div>
        </div>

        <figure class="photo" vladReveal>
          <img [src]="profile.photo" [alt]="'hero.photoAlt' | i18nextEager" width="780" height="740" />
          <figcaption class="mono muted"><span>{{ profile.name }}</span><span>{{ 'hero.location' | i18nextEager }}</span></figcaption>
        </figure>
      </div>
    </div>
  `,
  styles: `
    .hero { padding-top: clamp(56px, 10vw, 120px); padding-bottom: clamp(48px, 7vw, 88px); }
    .meta { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 40px; }
    .status { display: inline-flex; align-items: center; gap: 8px; }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ink); animation: pulse 2.4s infinite; }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(10, 10, 10, 0.35); }
      70% { box-shadow: 0 0 0 8px rgba(10, 10, 10, 0); }
      100% { box-shadow: 0 0 0 0 rgba(10, 10, 10, 0); }
    }
    .grid { display: grid; grid-template-columns: 1fr 300px; gap: clamp(32px, 6vw, 80px); align-items: end; }
    h1 { font-family: var(--serif); font-weight: 400; font-size: clamp(48px, 8.4vw, 112px); line-height: 0.95; letter-spacing: -0.025em; }
    h1 em { font-style: italic; color: var(--muted); }
    .lead { margin-top: 32px; max-width: 560px; font-size: clamp(17px, 1.6vw, 20px); line-height: 1.55; color: var(--text); }
    .lead b { font-weight: 500; color: var(--ink); }
    .cta { margin-top: 36px; display: flex; flex-wrap: wrap; gap: 12px; }
    .photo { aspect-ratio: 4 / 5; background: var(--soft); border: 1px solid var(--line); position: relative; overflow: hidden; margin: 0; }
    .photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; filter: grayscale(1) contrast(1.08); }
    .photo figcaption {
      position: absolute; left: 0; right: 0; bottom: 0;
      display: flex; justify-content: space-between;
      padding: 10px 12px; background: var(--paper); border-top: 1px solid var(--line);
    }
    @media (max-width: 820px) {
      .grid { grid-template-columns: 1fr; }
      .photo { max-width: 260px; }
    }
    @media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
  `,
})
export class HeroComponent {
  site = inject(SiteService);
  profile = PROFILE;
  time = signal(this.now());

  constructor() {
    const id = setInterval(() => this.time.set(this.now()), 30_000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  private now(): string {
    return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: PROFILE.timeZone });
  }
}
