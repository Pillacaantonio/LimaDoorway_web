import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-contact',

  templateUrl: './contact.html',
})
export class Contact {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  constructor() {
    // The contact form is the last element of the deferred block.
    afterNextRender(() => {
      const id = location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    });
  }
}
