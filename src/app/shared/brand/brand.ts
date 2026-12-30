import { LanguageService } from '../i18n/language.service';
import { inject, Component } from '@angular/core';

@Component({
  selector: 'app-brand',
  template: `
    <a href="#inicio" class="brand">
      <img width="48" height="48" alt="" src="assets/logo.svg" />
      <span
        >Lima Doorway Partners<small>{{ t('Softlanding · Perú') }}</small></span
      >
    </a>
  `,
  styleUrl: './brand.css',
})
export class Brand {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;
}
