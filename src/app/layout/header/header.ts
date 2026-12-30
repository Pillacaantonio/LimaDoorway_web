import { LanguageService } from '../../shared/i18n/language.service';
import { computed, signal, inject, Component } from '@angular/core';
import { Brand } from '../../shared/brand/brand';

@Component({
  selector: 'app-header',
  host: { '(window:scroll)': 'scrolled.set(window.scrollY > 32)' },
  imports: [Brand],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly window = window;
  readonly scrolled = signal(window.scrollY > 32);
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  links = computed(() =>
    ['Enfoque', 'Servicios', 'Proceso', 'Sectores', 'Programas'].map((label) => ({
      label: this.t(label),
      url: '#' + label.toLowerCase(),
    })),
  );
}
