import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';
import { plans } from './plans.data';
@Component({ selector: 'app-plans', templateUrl: './plans.html' })
export class Plans {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  plans = plans;
}
