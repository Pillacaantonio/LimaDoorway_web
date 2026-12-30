import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

@Directive({ selector: '[appReveal]' })
export class Reveal {
  readonly appReveal = input.required<string>();
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (
        !('IntersectionObserver' in window) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        return;

      const observer = new IntersectionObserver(
        (entries) => {
          // Only stagger elements that enter together on the same row.
          const rows = new Map<number, number>();
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target as HTMLElement;
            observer.unobserve(element);
            const row = Math.round(entry.boundingClientRect.top);
            const order = rows.get(row) ?? 0;
            rows.set(row, order + 1);
            element.style.setProperty('--reveal-delay', Math.min(order, 4) * 85 + 'ms');
            element.classList.replace('reveal-pending', 'reveal-enter');
          }
        },
        { rootMargin: '0px 0px -24px 0px' },
      );

      for (const element of this.host.nativeElement.querySelectorAll(this.appReveal())) {
        element.classList.add('reveal-pending');
        observer.observe(element);
      }
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
