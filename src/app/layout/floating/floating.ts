import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';
import { LucideMessageCircle, LucideCalendarDays, LucideMail } from '@lucide/angular';

@Component({
  selector: 'app-floating',
  imports: [LucideMessageCircle, LucideCalendarDays, LucideMail],
  templateUrl: './floating.html',
})
export class Floating {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;
}
