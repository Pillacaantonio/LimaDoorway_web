import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';
import { Brand } from '../../shared/brand/brand';

@Component({ selector: 'app-footer', imports: [Brand], templateUrl: './footer.html' })
export class Footer {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;
}
