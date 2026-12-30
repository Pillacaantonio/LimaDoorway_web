import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';
import { LucideArrowRight, LucideChevronRight, LucideChevronLeft } from '@lucide/angular';
import { Carousel } from '../../shared/carousel/carousel';
@Component({
  selector: 'app-hero',
  imports: [LucideArrowRight, LucideChevronRight, LucideChevronLeft],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero extends Carousel {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  slides = [
    { src: 'portada.jpg', alt: 'Costa Verde de Lima', title: 'Lima · Sede central' },
    {
      src: 'torres.svg',
      alt: 'Edificios del distrito financiero',
      title: '1 · Interlocutor responsable por cliente',
    },
    {
      src: 'puerto.svg',
      alt: 'Puerto comercial en el Pacífico',
      title: '360° · Legal, tributario, laboral y comercial',
    },
  ];
  constructor() {
    super(3, 4500);
  }
}
