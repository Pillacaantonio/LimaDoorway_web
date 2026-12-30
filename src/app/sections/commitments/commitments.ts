import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';

import { commitments } from './commitments.data';
@Component({ selector: 'app-commitments', imports: [], templateUrl: './commitments.html' })
export class Commitments {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  commitments = commitments;
}
