import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AmbientBackgroundComponent } from './core/components/ambient-background/ambient-background.component';
import { MobileNavComponent } from './core/components/mobile-nav/mobile-nav.component';
import { StatusBarComponent } from './core/components/status-bar/status-bar.component';
import { TopBarComponent } from './core/components/top-bar/top-bar.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    TopBarComponent,
    StatusBarComponent,
    MobileNavComponent,
    AmbientBackgroundComponent,
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly contenido = viewChild.required<ElementRef<HTMLElement>>('contenido');

  /**
   * Con <base href="/"> un href="#contenido" se resuelve como "/#contenido" y
   * llevaría al inicio desde cualquier otra ruta. Se enfoca el <main> a mano.
   */
  protected skipToContent(event: Event): void {
    event.preventDefault();
    const main = this.contenido().nativeElement;
    main.focus();
    main.scrollIntoView({ block: 'start' });
  }
}
