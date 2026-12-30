import { Component, inject } from '@angular/core';
import { LanguageService } from '../../shared/i18n/language.service';
import { sectors } from './sectors.data';

@Component({
  selector: 'app-sectors',
  template: `
    <section id="sectores" class="wrap text-center" aria-labelledby="sectores-title">
      <div class="label">{{ t('Sectores de especialización') }}</div>
      <h2 id="sectores-title">{{ t('Donde está la oportunidad, está nuestra experiencia.') }}</h2>
      <div class="grid gap-5 mt-10 md:grid-cols-2 lg:grid-cols-3">
        @for (s of sectors; track s.title) {
          <article>
            <h3>{{ t(s.title) }}</h3>
            <span class="figure">{{ t(s.value) }}</span>
            <small>{{ t(s.source) }}</small>
            <p>{{ t(s.text) }}</p>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    article {
      display: grid;
      grid-template-rows: subgrid;
      grid-row: span 4;
      gap: 12px;
      padding: 24px;
      border: 1px solid var(--line);
      border-top: 2px solid var(--gold);
      border-radius: 5px;
      background: var(--bg);
    }
    h3, .figure {
      margin: 0;
      align-self: center;
    }
    h3 { font-size: 22px; }
    p { font-size: 14px; }
  `,
})
export class Sectors {
  readonly t = inject(LanguageService).t;
  readonly sectors = sectors;
}
