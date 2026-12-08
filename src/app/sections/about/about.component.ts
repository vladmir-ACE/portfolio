import { Component } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { FACTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'vlad-about',
  imports: [I18NextModule, RevealDirective],
  template: `
    <section id="about" class="section">
      <div class="wrap">
        <div class="sec-head">
          <span class="mono muted">04</span>
          <h2>{{ 'about.title' | i18nextEager }}</h2>
        </div>

        <div class="about">
          <div class="txt" vladReveal>
            <p class="big">{{ 'about.big' | i18nextEager }}</p>
            <p>{{ 'about.p1' | i18nextEager }}</p>
            <p>{{ 'about.p2' | i18nextEager }}</p>
          </div>
          <dl class="facts" vladReveal>
            @for (f of facts; track f.label) {
              <div>
                <dt class="muted">{{ f.label | i18nextEager }}</dt>
                <dd>{{ f.value | i18nextEager }}</dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about { display: grid; grid-template-columns: 120px 1fr 300px; gap: 24px; }
    .txt { grid-column: 2; font-size: 19px; line-height: 1.65; max-width: 640px; color: var(--text); }
    .txt p + p { margin-top: 18px; }
    .big { font-family: var(--serif); font-size: clamp(26px, 2.8vw, 34px); line-height: 1.25; color: var(--ink); letter-spacing: -0.01em; }
    .facts { border-top: 1px solid var(--ink); align-self: start; }
    .facts div { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
    @media (max-width: 900px) {
      .about { grid-template-columns: 1fr; }
      .txt { grid-column: 1; }
    }
  `,
})
export class AboutComponent {
  facts = FACTS;
}
