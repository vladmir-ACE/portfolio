import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { I18NEXT_SERVICE, ITranslationService } from 'angular-i18next';

export type Lang = 'fr' | 'en';

@Injectable({ providedIn: 'root' })
export class SiteService {
  private i18next = inject<ITranslationService>(I18NEXT_SERVICE);
  private document = inject(DOCUMENT);

  readonly lang = signal<Lang>(this.normalize(this.i18next.language));

  constructor() {
    this.document.documentElement.lang = this.lang();
  }

  setLang(lang: Lang): void {
    if (lang === this.lang()) return;
    this.i18next.changeLanguage(lang).then(() => {
      this.lang.set(lang);
      this.document.documentElement.lang = lang;
    });
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private normalize(lng: string | undefined): Lang {
    return lng?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }
}
