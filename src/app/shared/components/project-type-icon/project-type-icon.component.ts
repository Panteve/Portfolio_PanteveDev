import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { ProjectType } from '../../../data/projects';

/** Ícono de línea según el tipo de proyecto. */
@Component({
  selector: 'app-project-type-icon',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (type()) {
        @case ('escritorio') {
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        }
        @case ('juegos') {
          <rect x="2" y="7" width="20" height="11" rx="5" />
          <path d="M7 11v3M5.5 12.5h3M16 12h.01M18 14h.01" />
        }
        @case ('movil') {
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
        }
        @case ('ia') {
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M10 10h4v4h-4z" />
        }
        @case ('diseno') {
          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        }
        @default {
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        }
      }
    </svg>
  `,
})
export class ProjectTypeIconComponent {
  readonly type = input.required<ProjectType>();
  readonly size = input(18);
}
