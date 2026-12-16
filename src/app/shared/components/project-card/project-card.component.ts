import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { PROJECT_TYPE_LABELS, Project, STATUS_LABELS } from '../../../data/projects';
import { statusTextClass } from '../../../shared/utils/project-status';
import { ArchitectureDiagramComponent } from '../architecture-diagram/architecture-diagram.component';
import { ProjectTypeIconComponent } from '../project-type-icon/project-type-icon.component';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { ProjectVisualComponent } from '../project-visual/project-visual.component';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-card',
  imports: [
    RouterLink,
    NgClass,
    ProjectVisualComponent,
    ArchitectureDiagramComponent,
    ProjectTypeIconComponent,
    TechIconComponent,
  ],
  templateUrl: './project-card.component.html',
  host: {
    '[class.is-featured]': 'project().featured',
  },
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    :host {
      display: block;
      height: 100%;
      --project-rgb: var(--accent);
    }

    .project-card {
      box-shadow: 0 18px 40px -30px rgb(0 0 0 / 0.85);
      transition:
        transform 150ms ease,
        border-color 150ms ease,
        box-shadow 150ms ease;
    }

    .project-card:hover,
    .project-card:focus-within {
      border-color: rgb(var(--project-rgb) / 0.35);
      box-shadow:
        0 22px 50px -28px rgb(0 0 0 / 0.95),
        0 0 34px -12px rgb(var(--project-rgb) / 0.25);
    }

    :host-context([data-theme='light']) .project-card {
      box-shadow:
        0 1px 2px rgb(31 42 82 / 0.06),
        0 12px 28px -20px rgb(31 42 82 / 0.35);
    }

    :host-context([data-theme='light']) .project-card:hover,
    :host-context([data-theme='light']) .project-card:focus-within {
      box-shadow:
        0 1px 2px rgb(31 42 82 / 0.08),
        0 18px 36px -20px rgb(31 42 82 / 0.4),
        0 0 30px -14px rgb(var(--project-rgb) / 0.35);
    }

    .project-header-tint {
      background:
        radial-gradient(circle at 12% 0%, rgb(var(--project-rgb) / 0.18), transparent 60%),
        linear-gradient(135deg, rgb(var(--project-rgb) / 0.06), transparent 70%);
    }

    .project-icon {
      color: rgb(var(--project-rgb));
    }

    .project-card-glow {
      background: radial-gradient(
        120% 70% at 100% 100%,
        rgb(var(--project-rgb) / 0.07),
        transparent 60%
      );
    }

    .tech-chip {
      background: rgb(var(--project-rgb) / 0.1);
      box-shadow: inset 0 0 0 1px rgb(var(--project-rgb) / 0.22);
    }

    .tech-chip-icon {
      color: rgb(var(--project-rgb));
    }

    .project-card-cta {
      color: rgb(var(--project-rgb));
    }

    .project-card-arrow {
      transition: transform 150ms ease;
    }

    .project-card:hover .project-card-arrow,
    .project-card:focus-within .project-card-arrow {
      transform: translateX(3px);
    }

    .project-card-topline {
      background: rgb(var(--project-rgb));
    }

    .project-accent {
      color: rgb(var(--project-rgb));
    }


    .project-card-link:focus-visible {
      outline: 2px solid rgb(var(--project-rgb));
      outline-offset: -2px;
      border-radius: 0.5rem;
    }

    @media (prefers-reduced-motion: no-preference) {
      .project-card:hover,
      .project-card:focus-within {
        transform: translateY(-2px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .project-card {
        transition: none;
      }
    }

    @media (min-width: 640px) {
      :host(.is-featured) {
        grid-column: span 2 / span 2;
      }
    }
  `,
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly index = input.required<number>();

  protected readonly statusLabel = computed(() => STATUS_LABELS[this.project().status]);
  protected readonly statusClass = computed(() => statusTextClass(this.project().status));
  protected readonly typeLabel = computed(() => PROJECT_TYPE_LABELS[this.project().tipo]);
  protected readonly colorVar = computed(() => `var(--${this.project().color})`);
  protected readonly indexLabel = computed(() => String(this.index()).padStart(2, '0'));
}
