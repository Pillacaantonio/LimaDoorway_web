import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';

import { markets } from './markets.data';
@Component({ selector: 'app-markets', imports: [], templateUrl: './markets.html' })
export class Markets {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  markets = markets;
}
