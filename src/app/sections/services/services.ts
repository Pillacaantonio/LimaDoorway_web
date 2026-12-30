import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';
import {
  LucideCompass,
  LucideLandmark,
  LucideTrendingUp,
  LucideShieldCheck,
} from '@lucide/angular';
import { services } from './services.data';
@Component({
  selector: 'app-services',
  imports: [LucideCompass, LucideLandmark, LucideTrendingUp, LucideShieldCheck],
  templateUrl: './services.html',
})
export class Services {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  services = services;
}
