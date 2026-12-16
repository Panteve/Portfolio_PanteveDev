import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Wordmark de Panteve convertido a trazos.
 * Las letras heredan el color del texto y el cursor usa el acento del tema.
 */
@Component({
  selector: 'app-panteve-wordmark',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <svg
      class="panteve-wordmark"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="16 12 282 72"
      role="img"
      aria-label="panteve"
    >
      <g fill="currentColor">
        <path
          transform="translate(24.00 62) scale(0.05600 -0.05600)"
          d="M77 -180V550H199V449Q214 501 253.0 530.5Q292 560 350 560Q403 560 443.5 534.0Q484 508 506.5 460.5Q529 413 529 350V201Q529 106 480.0 48.0Q431 -10 350 -10Q292 -10 252.5 20.0Q213 50 198 104L202 -26V-180ZM303 98Q351 98 377.5 124.0Q404 150 404 204V346Q404 400 377.5 426.0Q351 452 303 452Q255 452 228.5 423.0Q202 394 202 341V209Q202 156 228.5 127.0Q255 98 303 98Z"
        />
        <path
          transform="translate(57.60 62) scale(0.05600 -0.05600)"
          d="M239 -10Q155 -10 106.5 37.5Q58 85 58 162Q58 242 113.0 289.5Q168 337 264 337H398V376Q398 459 301 459Q257 459 231.0 442.0Q205 425 202 394H82Q86 468 144.5 514.0Q203 560 302 560Q407 560 465.0 511.0Q523 462 523 373V0H401V103Q394 50 351.0 20.0Q308 -10 239 -10ZM279 92Q334 92 366.0 119.0Q398 146 398 191V256H270Q229 256 205.0 233.0Q181 210 181 174Q181 137 206.5 114.5Q232 92 279 92Z"
        />
        <path
          transform="translate(91.20 62) scale(0.05600 -0.05600)"
          d="M77 0V550H199V447Q209 499 248.0 529.5Q287 560 347 560Q428 560 476.5 506.0Q525 452 525 361V0H400V346Q400 397 373.5 424.5Q347 452 302 452Q255 452 228.5 424.0Q202 396 202 344V0Z"
        />
        <path
          transform="translate(124.80 62) scale(0.05600 -0.05600)"
          d="M355 0Q278 0 232.5 44.5Q187 89 187 165V437H35V550H187V705H313V550H532V437H313V168Q313 144 326.5 128.5Q340 113 364 113H527V0Z"
        />
        <path
          transform="translate(158.40 62) scale(0.05600 -0.05600)"
          d="M301 -10Q231 -10 179.0 17.0Q127 44 98.5 93.5Q70 143 70 210V340Q70 407 98.5 456.5Q127 506 179.0 533.0Q231 560 301 560Q370 560 421.5 533.0Q473 506 501.5 457.5Q530 409 530 344V244H190V206Q190 150 219.0 121.5Q248 93 301 93Q340 93 367.5 106.5Q395 120 400 146H524Q511 75 450.0 32.5Q389 -10 301 -10ZM190 344V325L410 326V345Q410 402 382.0 433.0Q354 464 301 464Q246 464 218.0 432.5Q190 401 190 344Z"
        />
        <path
          transform="translate(192.00 62) scale(0.05600 -0.05600)"
          d="M221 0 36 550H167L273 216Q283 186 290.5 155.5Q298 125 301 103Q305 125 311.5 155.5Q318 186 327 215L432 550H564L380 0Z"
        />
        <path
          transform="translate(225.60 62) scale(0.05600 -0.05600)"
          d="M301 -10Q231 -10 179.0 17.0Q127 44 98.5 93.5Q70 143 70 210V340Q70 407 98.5 456.5Q127 506 179.0 533.0Q231 560 301 560Q370 560 421.5 533.0Q473 506 501.5 457.5Q530 409 530 344V244H190V206Q190 150 219.0 121.5Q248 93 301 93Q340 93 367.5 106.5Q395 120 400 146H524Q511 75 450.0 32.5Q389 -10 301 -10ZM190 344V325L410 326V345Q410 402 382.0 433.0Q354 464 301 464Q246 464 218.0 432.5Q190 401 190 344Z"
        />
      </g>
      <rect class="panteve-cursor" x="262.2" y="66" width="27.6" height="7" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      line-height: 0;
    }

    .panteve-wordmark {
      display: block;
      /* Se puede agrandar desde fuera con --wordmark-h (ej. en el inicio). */
      height: var(--wordmark-h, 1.5rem);
      width: auto;
      color: rgb(var(--text));
    }

    .panteve-cursor {
      fill: rgb(var(--accent));
      animation: panteve-blink 1.2s steps(1) infinite;
    }

    @keyframes panteve-blink {
      50% {
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .panteve-cursor {
        animation: none;
      }
    }
  `,
})
export class PanteveWordmarkComponent {}
