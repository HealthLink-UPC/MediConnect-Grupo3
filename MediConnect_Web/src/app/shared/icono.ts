import { Component, input } from '@angular/core';

export type NombreIcono =
  | 'inicio' | 'recetas' | 'emitidas' | 'solicitudes' | 'bandeja' | 'pacientes' | 'catalogo'
  | 'historial' | 'usuario' | 'salir' | 'estetoscopio' | 'pulso' | 'pastilla' | 'check';

/**
 * Íconos de línea (trazo uniforme, 24×24) en SVG propio: sin librerías ni emojis,
 * heredan el color del texto (currentColor) y se ven igual en todos los navegadores.
 */
@Component({
  selector: 'app-icono',
  host: { style: 'display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0' },
  template: `
    <svg [attr.width]="tam()" [attr.height]="tam()" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      @switch (nombre()) {
        @case ('inicio') { <path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9"/> }
        @case ('recetas') { <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/> }
        @case ('emitidas') { <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 14.5 2 2 4-4.5"/> }
        @case ('solicitudes') { <rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1"/><path d="M9 12h6M9 16h4"/> }
        @case ('bandeja') { <path d="M3 13 6 5h12l3 8"/><path d="M3 13v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/><path d="M3 13h5l1 2h6l1-2h5"/> }
        @case ('pacientes') { <circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.3a6.5 6.5 0 0 1 3.5 5.7"/> }
        @case ('catalogo') { <path d="m12 2.5 9.5 5-9.5 5-9.5-5z"/><path d="m2.5 12.5 9.5 5 9.5-5"/><path d="m2.5 17 9.5 5 9.5-5"/> }
        @case ('historial') { <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/> }
        @case ('usuario') { <circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/> }
        @case ('salir') { <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="m16 8 4 4-4 4"/><path d="M20 12H9"/> }
        @case ('estetoscopio') { <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M5 2v2M11 2v2"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/> }
        @case ('pulso') { <path d="M3 12h4l3-8 4 16 3-8h4"/> }
        @case ('pastilla') { <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/> }
        @case ('check') { <path d="m5 12.5 4.5 4.5L19 7.5"/> }
      }
    </svg>
  `,
})
export class Icono {
  nombre = input.required<NombreIcono>();
  tam = input(20);
}
