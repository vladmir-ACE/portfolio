import { Component } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { SKILLS } from '../../data/portfolio.data';

@Component({
  selector: 'vlad-skills',
  imports: [I18NextModule],
  template: `
    <section id="skills" class="section">
      <div class="wrap">
        <div class="sec-head">
          <span class="mono muted">03</span>
          <h2>{{ 'skills.title' | i18nextEager }}</h2>
          <p>{{ 'skills.intro' | i18nextEager }}</p>
        </div>

        <div class="cols">
          @for (group of groups; track group.title) {
            <div>
              <h4 class="mono muted">{{ group.title | i18nextEager }}</h4>
              <ul>
                @for (s of group.items; track s.name) {
                  <li>
                    {{ s.name }}
                    <span class="lvl" role="img" [attr.aria-label]="'skills.level' | i18nextEager: { level: s.level }">
                      @for (i of dots; track i) {
                        <i [class.f]="i <= s.level"></i>
                      }
                    </span>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .cols { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--ink); }
    .cols > div { padding: 24px 24px 24px 0; border-bottom: 1px solid var(--line); }
    .cols > div + div { padding-left: 24px; border-left: 1px solid var(--line); }
    h4 { margin-bottom: 16px; font-weight: 400; }
    li { list-style: none; font-size: 17px; line-height: 1.9; display: flex; justify-content: space-between; align-items: center; }
    .lvl { display: flex; gap: 3px; }
    .lvl i { width: 5px; height: 5px; border-radius: 50%; background: #d4d4d2; }
    .lvl i.f { background: var(--ink); }
    @media (max-width: 900px) {
      .cols { grid-template-columns: 1fr 1fr; }
      .cols > div:nth-child(3) { padding-left: 0; border-left: 0; }
    }
    @media (max-width: 520px) {
      .cols { grid-template-columns: 1fr; }
      .cols > div { padding-left: 0 !important; border-left: 0 !important; }
    }
  `,
})
export class SkillsComponent {
  groups = SKILLS;
  dots = [1, 2, 3];
}
