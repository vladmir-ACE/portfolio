import { Component, inject, signal } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { NAV, PROFILE } from '../../data/portfolio.data';
import { Lang, SiteService } from '../../shared/site.service';

@Component({
  selector: 'vlad-header',
  imports: [I18NextModule],
  template: `
    <header>
      <div class="wrap bar">
        <a href="#top" class="brand" (click)="go('top', $event)">
          {{ profile.name }} <span>— {{ 'header.role' | i18nextEager }}</span>
        </a>

        <nav class="desktop" aria-label="Navigation principale">
          @for (item of nav; track item.id) {
            <a [href]="'#' + item.id" (click)="go(item.id, $event)">{{ item.label | i18nextEager }}</a>
          }
        </nav>

        <div class="right">
          <div class="lang" role="group" aria-label="Langue">
            @for (l of langs; track l; let last = $last) {
              <button type="button" [class.on]="site.lang() === l" [attr.aria-pressed]="site.lang() === l" (click)="site.setLang(l)">
                {{ l.toUpperCase() }}
              </button>
              @if (!last) { <span aria-hidden="true">/</span> }
            }
          </div>
          <a class="btn cv" [href]="profile.cv" download>{{ 'header.cv' | i18nextEager }} <span aria-hidden="true">↓</span></a>
          <button type="button" class="burger" [attr.aria-expanded]="open()" (click)="open.set(!open())">
            {{ (open() ? 'header.close' : 'header.menu') | i18nextEager }}
          </button>
        </div>
      </div>

      @if (open()) {
        <nav class="mobile wrap" aria-label="Navigation mobile">
          @for (item of nav; track item.id) {
            <a [href]="'#' + item.id" (click)="go(item.id, $event)">{{ item.label | i18nextEager }}</a>
          }
          <a [href]="profile.cv" download>{{ 'header.cv' | i18nextEager }} ↓</a>
        </nav>
      }
    </header>
  `,
  styles: `
    header {
      position: sticky; top: 0; z-index: 10;
      background: rgba(250, 250, 249, 0.88);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--line);
    }
    .bar { display: flex; align-items: center; justify-content: space-between; height: var(--header-h); }
    .brand { font-weight: 600; letter-spacing: -0.01em; }
    .brand span { color: var(--muted); font-weight: 400; }
    .desktop { display: flex; gap: 28px; font-size: 14px; }
    .desktop a { color: var(--muted); transition: color 0.15s; }
    .desktop a:hover { color: var(--ink); }
    .right { display: flex; align-items: center; gap: 18px; }
    .lang { font-family: var(--mono); font-size: 12px; display: flex; gap: 6px; color: var(--muted); }
    .lang button { background: none; border: 0; font: inherit; color: var(--muted); cursor: pointer; }
    .lang button.on { color: var(--ink); text-decoration: underline; text-underline-offset: 4px; }
    .burger { display: none; background: none; border: 0; font: 500 14px var(--sans); cursor: pointer; }
    .mobile { display: none; }

    @media (max-width: 900px) {
      .desktop { display: none; }
      .burger { display: block; }
      .mobile { display: flex; flex-direction: column; padding-bottom: 12px; }
      .mobile a { padding: 14px 0; border-top: 1px solid var(--line); font-size: 18px; }
    }
    @media (max-width: 520px) {
      .brand span, .cv { display: none; }
    }
  `,
})
export class HeaderComponent {
  site = inject(SiteService);
  profile = PROFILE;
  nav = NAV;
  langs: Lang[] = ['fr', 'en'];
  open = signal(false);

  go(id: string, event: Event): void {
    this.open.set(false);
    this.site.scrollTo(id, event);
  }
}
