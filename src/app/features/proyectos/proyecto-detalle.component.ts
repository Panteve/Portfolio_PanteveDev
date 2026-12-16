import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { STATUS_LABELS, getProjectById } from '../../data/projects';
import { ArchitectureDiagramComponent } from '../../shared/components/architecture-diagram/architecture-diagram.component';
import { ProjectVisualComponent } from '../../shared/components/project-visual/project-visual.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';
import { statusTextClass } from '../../shared/utils/project-status';

@Component({
  selector: 'app-proyecto-detalle',
  imports: [RouterLink, ProjectVisualComponent, ArchitectureDiagramComponent, TechIconComponent],
  host: {
    class: 'flex flex-1 flex-col',
    '(document:keydown.escape)': 'closeShot()',
    '(document:keydown.arrowright)': 'activeIndex() !== null && stepShot(1)',
    '(document:keydown.arrowleft)': 'activeIndex() !== null && stepShot(-1)',
  },
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './proyecto-detalle.component.html',
  styles: `
    .detail-heading {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 15px;
      font-weight: 600;
      color: rgb(var(--text));
    }

    .detail-heading::before {
      content: '##';
      color: rgb(var(--project-rgb));
    }

    .detail-accent {
      color: rgb(var(--project-rgb));
    }

    .detail-accent-bar,
    .detail-dot {
      background: rgb(var(--project-rgb));
    }

    .detail-chip {
      background: rgb(var(--project-rgb) / 0.1);
      box-shadow: inset 0 0 0 1px rgb(var(--project-rgb) / 0.22);
    }
  `,
})
export class ProyectoDetalleComponent {
  // El router entrega el parámetro :id como input (withComponentInputBinding).
  readonly id = input.required<string>();

  protected readonly project = computed(() => getProjectById(this.id()));
  protected readonly colorVar = computed(() => {
    const project = this.project();
    return project ? `var(--${project.color})` : null;
  });
  protected readonly statusLabel = computed(() => {
    const project = this.project();
    return project ? STATUS_LABELS[project.status] : '';
  });
  protected readonly badgeClass = computed(() => {
    const project = this.project();
    return project ? statusTextClass(project.status) : '';
  });

  /** Captura ampliada (null = cerrada). */
  protected readonly activeIndex = signal<number | null>(null);
  protected readonly activeShot = computed(() => {
    const index = this.activeIndex();
    const gallery = this.project()?.gallery ?? [];
    return index === null ? null : (gallery[index] ?? null);
  });

  constructor() {
    const seo = inject(SeoService);

    effect(() => {
      const project = this.project();
      seo.set(
        project ? `${project.name} · Proyecto · Diego` : 'Proyecto no encontrado · Diego',
        project?.summary ?? 'El proyecto solicitado no existe en el portfolio.',
      );
    });
  }

  protected openShot(index: number): void {
    this.activeIndex.set(index);
  }

  protected closeShot(): void {
    this.activeIndex.set(null);
  }

  protected stepShot(direction: 1 | -1): void {
    const total = this.project()?.gallery?.length ?? 0;
    const index = this.activeIndex();
    if (index === null || total === 0) {
      return;
    }
    this.activeIndex.set((index + direction + total) % total);
  }
}
