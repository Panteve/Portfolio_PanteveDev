import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { AboutHighlight } from '../../../data/about';

/** Línea de datos rápidos (ubicación, idioma, estado) con íconos. */
@Component({
  selector: 'app-quick-facts',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <ul
      class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted"
      aria-label="Datos rápidos"
    >
      @for (item of facts(); track item.label) {
        <li class="inline-flex items-center gap-1.5" [class.text-green]="item.icon === 'status'">
          @switch (item.icon) {
            @case ('location') {
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="text-accent" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            }
            @case ('language') {
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="text-accent-2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            }
            @case ('status') {
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
              </svg>
            }
          }
          {{ item.label }}
        </li>
      }
    </ul>
  `,
})
export class QuickFactsComponent {
  readonly facts = input.required<AboutHighlight[]>();
}
