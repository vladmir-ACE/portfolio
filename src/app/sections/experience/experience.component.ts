import { Component } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { EXPERIENCES } from '../../data/portfolio.data';

@Component({
  selector: 'vlad-experience',
  imports: [I18NextModule],
  template: `
    <section id="experience" class="section">
      <div class="wrap">
        <div class="sec-head">
          <span class="mono muted">01</span>
          <h2>{{ 'xp.title' | i18nextEager }}</h2>
        </div>

        <div class="xp">
          @for (xp of experiences; track xp.company; let first = $first) {
            <details [open]="first">
              <summary>
                <span class="mono muted when">{{ xp.period | i18nextEager }}</span>
                <div>
                  <div class="co">{{ xp.company }}</div>
                  <div class="role">{{ xp.role | i18nextEager }}</div>
                </div>
                <span class="stack">{{ xp.stack.join(' · ') }}</span>
                <span class="plus" aria-hidden="true">+</span>
              </summary>
              <div class="body">
                <ul>
                  @for (b of xp.bullets; track b) {
                    <li>{{ b | i18nextEager }}</li>
                  }
                </ul>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .xp { border-top: 1px solid var(--ink); }
    details { border-bottom: 1px solid var(--line); }
    summary {
      list-style: none; cursor: pointer;
      display: grid; grid-template-columns: 120px 1fr 1fr 28px; gap: 24px; align-items: baseline;
      padding: 26px 0; transition: padding 0.2s;
    }
    summary::-webkit-details-marker { display: none; }
    summary:hover { padding-left: 8px; }
    .co { font-size: 22px; font-weight: 500; letter-spacing: -0.01em; }
    .role { color: var(--muted); font-size: 15px; margin-top: 2px; }
    .stack { font-family: var(--mono); font-size: 12px; color: var(--muted); text-align: right; }
    .plus { font-family: var(--mono); font-size: 18px; text-align: right; transition: transform 0.2s; }
    details[open] .plus { transform: rotate(45deg); }
    .body { display: grid; grid-template-columns: 120px 1fr; gap: 24px; padding: 0 0 30px; }
    ul { grid-column: 2; list-style: none; max-width: 680px; }
    li { position: relative; padding-left: 22px; margin: 8px 0; color: var(--text); }
    li::before { content: '—'; position: absolute; left: 0; color: var(--muted); }
    @media (max-width: 820px) {
      summary { grid-template-columns: 1fr 28px; }
      .when { grid-column: 1 / -1; }
      .stack { display: none; }
      .body { grid-template-columns: 1fr; }
      ul { grid-column: 1; }
    }
  `,
})
export class ExperienceComponent {
  experiences = EXPERIENCES;
}
