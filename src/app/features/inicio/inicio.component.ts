import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { LANDING_INTRO, QUICK_FACTS } from '../../data/about';
import { PROFILE, STACK } from '../../data/profile';
import { QuickFactsComponent } from '../../shared/components/quick-facts/quick-facts.component';
import { PanteveWordmarkComponent } from '../../core/components/panteve-wordmark/panteve-wordmark.component';
import { ProfileCardComponent } from './components/profile-card/profile-card.component';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, ProfileCardComponent, QuickFactsComponent, PanteveWordmarkComponent],
  templateUrl: './inicio.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    :host {
      display: flex;
      flex: 1;
      flex-direction: column;
    }

    .inicio-wordmark {
      --wordmark-h: 3.25rem;
      margin-left: -0.35rem;
    }

    @media (min-width: 640px) {
      .inicio-wordmark {
        --wordmark-h: 4.5rem;
      }
    }

    @media (min-width: 1024px) {
      .inicio-wordmark {
        --wordmark-h: 5.5rem;
      }
    }
  `,
})
export class InicioComponent {
  protected readonly profile = PROFILE;
  protected readonly stack = STACK;
  protected readonly intro = LANDING_INTRO;
  protected readonly facts = QUICK_FACTS;

  constructor() {
    inject(SeoService).set(
      `${PROFILE.firstName} ${PROFILE.lastName} · Portfolio`,
      'Portfolio de Diego Rojas, estudiante de Ingeniería de Software en Bogotá. Desarrollo web y backend, pruebas y soporte TI.',
    );
  }
}
