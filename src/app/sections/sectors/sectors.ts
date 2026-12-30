import { LanguageService } from '../../shared/i18n/language.service';
import { inject, Component } from '@angular/core';

import { sectors } from './sectors.data';
import { Carousel } from '../../shared/carousel/carousel';
@Component({ selector: 'app-sectors', imports: [], templateUrl: './sectors.html' })
export class Sectors extends Carousel {
  readonly lang = inject(LanguageService);
  readonly t = this.lang.t;

  sectors = sectors;
  abs = Math.abs;
  offset = 0;
  private pointer?: number;
  private origin = 0;
  private spacing = 1;
  private moved = false;

  get dragging() {
    return this.pointer !== undefined;
  }

  beginDrag(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || this.dragging) return;
    const deck = event.currentTarget as HTMLElement;
    const card = (event.target as Element).closest('button');
    // Capture on the card so a stationary press still activates its normal click.
    (card ?? deck).setPointerCapture(event.pointerId);
    this.pointer = event.pointerId;
    this.origin = event.clientX;
    this.spacing = (card ?? deck.querySelector('button')!).offsetWidth * 0.78;
    this.moved = false;
    this.pause(true);
  }

  updateDrag(event: PointerEvent) {
    if (event.pointerId !== this.pointer) return;
    const dx = event.clientX - this.origin;
    if (Math.abs(dx) > 6) this.moved = true;
    if (this.moved) this.offset = Math.max(-1, Math.min(1, dx / this.spacing));
  }

  finishDrag(event: PointerEvent, cancelled = false) {
    if (event.pointerId !== this.pointer) return;
    this.pointer = undefined;
    this.offset = 0;
    const dx = event.clientX - this.origin;
    if (!cancelled && Math.abs(dx) >= 45) {
      this.moved = true;
      this.move(-Math.sign(dx));
    }
    const deck = event.currentTarget as HTMLElement;
    this.pause(event.pointerType === 'mouse' && deck.matches(':hover'));
  }

  selectCard(event: MouseEvent, delta: number) {
    if (event.detail === 0 || !this.moved) this.move(delta);
  }

  constructor() {
    super(sectors.length, 4000);
  }
  distance(i: number) {
    return ((i - this.index() + 9) % 6) - 3;
  }
}
