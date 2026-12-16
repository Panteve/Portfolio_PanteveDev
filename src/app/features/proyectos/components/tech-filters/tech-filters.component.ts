import { Component, computed, input, output, signal, ChangeDetectionStrategy } from '@angular/core';
import { PROJECTS, ProjectType, ProjectTypeOption, TechnologyFilter } from '../../../../data/projects';
import { ProjectTypeIconComponent } from '../../../../shared/components/project-type-icon/project-type-icon.component';
import { TechIconComponent } from '../../../../shared/components/tech-icon/tech-icon.component';

@Component({
  selector: 'app-tech-filters',
  imports: [TechIconComponent, ProjectTypeIconComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './tech-filters.component.html',
})
export class TechFiltersComponent {
  readonly types = input.required<ProjectTypeOption[]>();
  readonly activeTypes = input.required<ProjectType[]>();
  readonly technologies = input.required<TechnologyFilter[]>();
  readonly active = input.required<string[]>();

  readonly toggleType = output<ProjectType>();
  readonly toggle = output<string>();
  readonly clear = output<void>();

  protected readonly query = signal('');

  /** Solo los tipos que tienen proyectos, con cuántos hay de cada uno. */
  protected readonly visibleTypes = computed(() =>
    this.types()
      .map((type) => ({
        ...type,
        count: PROJECTS.filter((project) => project.tipo === type.value).length,
      }))
      .filter((type) => type.count > 0),
  );

  protected readonly activeCount = computed(
    () => this.activeTypes().length + this.active().length,
  );

  protected readonly filteredTechnologies = computed(() => {
    const query = this.query().trim().toLowerCase();
    const technologies = this.technologies();

    if (!query) {
      return technologies;
    }

    return technologies.filter((technology) => technology.name.toLowerCase().includes(query));
  });

  protected isTypeActive(type: ProjectType): boolean {
    return this.activeTypes().includes(type);
  }

  protected isActive(name: string): boolean {
    return this.active().includes(name);
  }

  /** Fila de un filtro: barra de acento a la izquierda cuando está activo. */
  protected rowClass(active: boolean): string {
    const base =
      'relative flex cursor-pointer items-center gap-2.5 rounded-md py-1.5 pl-3 pr-2 text-[13px] transition-colors duration-150 before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:transition-colors';

    return active
      ? `${base} bg-accent/10 text-ink before:bg-accent`
      : `${base} text-muted before:bg-transparent hover:bg-ink/5 hover:text-ink`;
  }

  /** Casilla propia (la nativa queda oculta pero accesible). */
  protected boxClass(active: boolean): string {
    const base =
      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-side';

    return active ? `${base} border-accent bg-accent text-bg` : `${base} border-ink/25 bg-transparent`;
  }

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
