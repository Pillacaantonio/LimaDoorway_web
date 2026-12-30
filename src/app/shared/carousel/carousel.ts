import { DestroyRef, inject, signal } from '@angular/core';
export abstract class Carousel {
  readonly index = signal(0);
  private readonly motion = matchMedia('(prefers-reduced-motion: reduce)');
  private timer?: number;
  private paused = false;
  private startX = 0;
  constructor(
    readonly count: number,
    private interval: number,
  ) {
    this.restart();
    this.motion.addEventListener('change', this.restart);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(this.timer);
      this.motion.removeEventListener('change', this.restart);
    });
  }
  private restart = () => {
    clearInterval(this.timer);
    if (!this.paused && !this.motion.matches)
      this.timer = window.setInterval(() => this.move(1), this.interval);
  };
  pause(value: boolean) {
    this.paused = value;
    this.restart();
  }
  move(delta: number) {
    this.index.update((i) => (i + delta + this.count) % this.count);
    this.restart();
  }
  start(event: TouchEvent) {
    this.startX = event.touches[0].clientX;
  }
  end(event: TouchEvent) {
    const dx = this.startX - event.changedTouches[0].clientX;
    if (Math.abs(dx) > 45) this.move(Math.sign(dx));
  }
}
