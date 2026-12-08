import { Component } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { PROJECTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'vlad-projects',
  imports: [I18NextModule, RevealDirective],
  template: `
    <section id="projects" class="section">
      <div class="wrap">
        <div class="sec-head">
          <span class="mono muted">02</span>
          <h2>{{ 'projects.title' | i18nextEager }}</h2>
          <p>{{ 'projects.intro' | i18nextEager }}</p>
        </div>

        <div class="grid">
          @for (p of projects; track p.url) {
            <a class="proj" [class.wide]="p.wide" [href]="p.url" target="_blank" rel="noopener" vladReveal>
              <div class="shot">
                <div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>{{ p.domain }}</span></div>
                <div class="inner">
                  <img [src]="p.image" [alt]="('projects.shotAlt' | i18nextEager) + ' — ' + p.domain" loading="lazy" />
                </div>
              </div>
              <div class="meta">
                <div>
                  <h3>{{ p.title | i18nextEager }} <span class="arr" aria-hidden="true">↗</span></h3>
                  <p>{{ p.description | i18nextEager }}</p>
                  <div class="tags">
                    @for (t of p.tags; track t) {
                      <span class="tag">{{ t | i18nextEager }}</span>
                    }
                  </div>
                </div>
                <span class="mono muted">{{ p.year }}</span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(24px, 3vw, 40px); }
    .proj { display: block; }
    .proj.wide { grid-column: 1 / -1; }
    .shot { aspect-ratio: 16 / 10; background: var(--soft); border: 1px solid var(--line); overflow: hidden; position: relative; }
    .proj.wide .shot { aspect-ratio: 2 / 1; }
    .bar {
      height: 28px; border-bottom: 1px solid var(--line); background: var(--paper);
      display: flex; align-items: center; gap: 6px; padding: 0 12px;
    }
    .bar i { width: 8px; height: 8px; border-radius: 50%; border: 1px solid #bdbdbb; }
    .bar span { margin-left: 12px; font-family: var(--mono); font-size: 11px; color: var(--muted); }
    .inner { position: absolute; inset: 28px 0 0; transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1); }
    .inner img {
      width: 100%; height: 100%; object-fit: cover; object-position: top center;
      filter: grayscale(1) contrast(1.05); transition: filter 0.5s ease;
    }
    .proj:hover .inner { transform: scale(1.04); }
    .proj:hover .inner img { filter: none; }
    .meta { display: flex; justify-content: space-between; gap: 16px; margin-top: 16px; align-items: baseline; }
    h3 { font-size: 19px; font-weight: 500; letter-spacing: -0.01em; }
    .arr { display: inline-block; transition: transform 0.2s; }
    .proj:hover .arr { transform: translate(3px, -3px); }
    .meta p { color: var(--muted); font-size: 15px; margin-top: 6px; max-width: 480px; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
    .tag { font-family: var(--mono); font-size: 11px; padding: 3px 8px; border: 1px solid var(--line); border-radius: 999px; color: #3a3a3a; }
    @media (max-width: 820px) {
      .grid { grid-template-columns: 1fr; }
      .proj.wide .shot { aspect-ratio: 16 / 10; }
    }
  `,
})
export class ProjectsComponent {
  projects = PROJECTS;
}
