import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';

import { stats } from './stats.data';
@Component({ selector: 'app-stats', imports: [], templateUrl: './stats.html' })
export class Stats {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  stats = stats;
}
