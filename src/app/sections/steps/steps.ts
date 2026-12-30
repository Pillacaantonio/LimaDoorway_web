import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';
import { steps } from './steps.data';

@Component({ selector: 'app-steps', templateUrl: './steps.html' })
export class Steps {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  steps = steps;
}
