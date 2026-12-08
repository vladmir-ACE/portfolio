import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { I18NEXT_SERVICE, I18NextModule, ITranslationService } from 'angular-i18next';
import i18nextLanguageDetector from 'i18next-browser-languagedetector';
import i18nextHttpBackend from 'i18next-http-backend';

import { routes } from './app.routes';

function initI18n() {
  const i18next = inject<ITranslationService>(I18NEXT_SERVICE);
  return i18next
    .use(i18nextHttpBackend)
    .use(i18nextLanguageDetector)
    .init({
      supportedLngs: ['fr', 'en'],
      load: 'languageOnly',
      fallbackLng: 'en',
      returnEmptyString: false,
      ns: ['translation'],
      defaultNS: 'translation',
      backend: {
        loadPath: '/assets/locales/{{lng}}.json',
      },
      detection: {
        order: ['querystring', 'localStorage', 'cookie', 'navigator', 'htmlTag'],
        caches: ['localStorage', 'cookie'],
      },
    });
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    provideHttpClient(),
    importProvidersFrom(I18NextModule.forRoot()),
    provideAppInitializer(initI18n),
  ],
};
