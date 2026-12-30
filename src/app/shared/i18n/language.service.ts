import { Injectable, signal } from '@angular/core';
import { english } from './english';

type Language = 'es' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly selected = signal<Language>('es');
  readonly current = this.selected.asReadonly();

  constructor() {
    let initial: Language = 'es';
    try {
      if (localStorage.getItem('lang') === 'en') initial = 'en';
    } catch {
      // Storage is optional, for example in private browsing.
    }
    this.set(initial);
  }

  set(language: Language) {
    this.selected.set(language);
    document.documentElement.lang = language;
    document.title = 'Lima Doorway Partners | ' + this.t('Softlanding corporativo en el Perú');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        language === 'en'
          ? 'Strategic partner for foreign companies setting up and growing in Peru. Legal setup, compliance and business development.'
          : 'Aliado estratégico para empresas extranjeras que se instalan y crecen en Perú. Instalación legal, cumplimiento y desarrollo de negocios.',
      );
    try {
      localStorage.setItem('lang', language);
    } catch {
      // The selection still applies to this page.
    }
  }

  readonly t = (text: string): string => (this.current() === 'en' ? (english[text] ?? text) : text);
}
