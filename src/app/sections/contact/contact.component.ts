import { Component, signal } from '@angular/core';
import { I18NextModule } from 'angular-i18next';
import { PROFILE } from '../../data/portfolio.data';

interface ContactLink {
  label: string;
  href: string;
  icon: string;
  download?: boolean;
}

@Component({
  selector: 'vlad-contact',
  imports: [I18NextModule],
  template: `
    <section id="contact" class="contact">
      <div class="wrap">
        <div class="mono muted kicker">{{ 'contact.kicker' | i18nextEager }}</div>
        <h2>
          {{ 'contact.title1' | i18nextEager }}<br />
          <em>{{ 'contact.title2' | i18nextEager }}</em> {{ 'contact.title3' | i18nextEager }}
        </h2>

        <div class="mail">
          <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>
          <button type="button" class="copy" (click)="copy()">
            {{ (copied() ? 'contact.copied' : 'contact.copy') | i18nextEager }}
          </button>
        </div>

        <div class="links">
          @for (l of links; track l.href) {
            @if (l.download) {
              <a [href]="l.href" download>{{ l.label | i18nextEager }} <span aria-hidden="true">{{ l.icon }}</span></a>
            } @else {
              <a [href]="l.href" target="_blank" rel="noopener">{{ l.label | i18nextEager }} <span aria-hidden="true">{{ l.icon }}</span></a>
            }
          }
        </div>

        <footer class="mono muted">
          <span>{{ 'contact.rights' | i18nextEager: { year: year } }}</span>
          <span>{{ 'contact.built' | i18nextEager }}</span>
        </footer>
      </div>
    </section>
  `,
  styles: `
    .contact { background: var(--ink); color: var(--paper); padding: clamp(72px, 10vw, 128px) 0 40px; scroll-margin-top: var(--header-h); }
    .muted { color: #8f8f8f; }
    .kicker { margin-bottom: 28px; }
    h2 { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 7.4vw, 96px); line-height: 1; letter-spacing: -0.025em; max-width: 900px; }
    h2 em { color: #8f8f8f; }
    .mail { margin-top: 48px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
    .mail a { font-size: clamp(22px, 3vw, 36px); border-bottom: 1px solid #555; padding-bottom: 4px; transition: border-color 0.15s; }
    .mail a:hover { border-color: var(--paper); }
    .copy { font-family: var(--mono); font-size: 12px; background: none; border: 1px solid #444; color: var(--paper); border-radius: 999px; padding: 7px 12px; cursor: pointer; }
    .copy:hover { border-color: var(--paper); }
    .links { margin-top: 72px; display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); border-top: 1px solid #2a2a2a; }
    .links a {
      display: flex; justify-content: space-between;
      padding: 20px 24px; border-bottom: 1px solid #2a2a2a; border-right: 1px solid #2a2a2a;
      transition: padding 0.2s;
    }
    .links a:first-child { padding-left: 0; }
    .links a:last-child { border-right: 0; }
    .links a:hover { padding-left: 32px; }
    .links a:first-child:hover { padding-left: 8px; }
    footer { margin-top: 72px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
    @media (max-width: 820px) {
      .links { grid-template-columns: 1fr; }
      .links a, .links a:first-child { padding-left: 0; border-right: 0; }
      .links a:hover, .links a:first-child:hover { padding-left: 8px; }
    }
  `,
})
export class ContactComponent {
  profile = PROFILE;
  year = new Date().getFullYear();
  copied = signal(false);

  links: ContactLink[] = [
    { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: '↗' },
    { label: 'WhatsApp', href: PROFILE.links.whatsapp, icon: '↗' },
    ...(PROFILE.links.github ? [{ label: 'GitHub', href: PROFILE.links.github, icon: '↗' }] : []),
    { label: 'contact.cv', href: PROFILE.cv, icon: '↓', download: true },
  ];

  copy(): void {
    navigator.clipboard?.writeText(PROFILE.email);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1600);
  }
}
