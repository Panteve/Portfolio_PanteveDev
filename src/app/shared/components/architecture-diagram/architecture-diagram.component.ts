import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { ArchitectureNode, ProjectColor } from '../../../data/projects';

/** Diagrama simple de capas: cajas unidas por flechas (vertical en móvil). */
@Component({
  selector: 'app-architecture-diagram',
  changeDetection: ChangeDetectionStrategy.Eager,
  host: { '[style.--project-rgb]': 'colorVar()', class: 'block' },
  template: `
    <ol class="flex flex-col items-stretch gap-1.5 sm:flex-row sm:items-center" aria-label="Arquitectura del sistema">
      @for (node of nodes(); track node.label; let last = $last) {
        <li class="flex flex-col items-center gap-1.5 sm:flex-1 sm:flex-row">
          <div class="arch-node w-full rounded-lg border px-3 py-3 text-center">
            <p class="text-sm font-semibold text-ink">{{ node.label }}</p>
            @if (node.detail) {
              <p class="mt-0.5 font-mono text-xs text-muted">{{ node.detail }}</p>
            }
          </div>
          @if (!last) {
            <svg
              class="arch-arrow h-4 w-4 shrink-0 rotate-90 sm:rotate-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          }
        </li>
      }
    </ol>
  `,
  styles: `
    .arch-node {
      border-color: rgb(var(--project-rgb) / 0.35);
      background: rgb(var(--project-rgb) / 0.08);
    }

    .arch-arrow {
      color: rgb(var(--project-rgb) / 0.8);
    }
  `,
})
export class ArchitectureDiagramComponent {
  readonly nodes = input.required<ArchitectureNode[]>();
  readonly color = input<ProjectColor>('accent');

  protected readonly colorVar = computed(() => `var(--${this.color()})`);
}
