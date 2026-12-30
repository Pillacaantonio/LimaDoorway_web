import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';

import { pillars } from './pillars.data';
@Component({ selector: 'app-pillars', imports: [], templateUrl: './pillars.html' })
export class Pillars {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  pillars = pillars;
}
