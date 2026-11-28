import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { iniciales } from '../core/util';
import { Icono, NombreIcono } from '../shared/icono';

interface Enlace { ruta: string; texto: string; icono: NombreIcono; }

/** Barra lateral azul + cabecera. Menú por rol según el informe (4.2.3). */
@Component({
  selector: 'app-portal',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icono],
  template: `
    <div class="portal">
      <aside class="lateral">
        <div class="auth-logo"><img src="img/favicon.png" alt=""> MediConnect</div>
        <span class="badge-portal"><app-icono [nombre]="auth.esMedico() ? 'estetoscopio' : 'pulso'" [tam]="16" />{{ auth.esMedico() ? 'Portal Médico' : 'Portal Paciente' }}</span>
        <nav aria-label="Navegación principal">
          @for (e of enlaces(); track e.ruta) {
            <a [routerLink]="e.ruta" routerLinkActive="activo"><app-icono [nombre]="e.icono" />{{ e.texto }}</a>
          }
          <a (click)="auth.pedirSalir()" role="button" tabindex="0" (keydown.enter)="auth.pedirSalir()"><app-icono nombre="salir" />Cerrar sesión</a>
        </nav>
        <div class="ayuda"><b>¿Necesitas ayuda?</b>Estamos disponibles de lunes a viernes, 8:00-18:00.</div>
      </aside>
      <div class="contenido">
        <header class="topbar">
          <span class="muted small">Atención segura · Datos protegidos</span>
          <div class="user">
            <span class="avatar">{{ ini() }}</span>
            <span><b>{{ nombre() }}</b><span class="muted small">{{ auth.esMedico() ? 'Médico' : 'Paciente' }}</span></span>
          </div>
        </header>
        <main class="main"><router-outlet /></main>
        <footer class="pie">
          <span>© {{ anio }} MediConnect · Atención segura</span>
          <span>Información clínica cifrada y confidencial</span>
        </footer>
      </div>
    </div>

    @if (auth.pidiendoSalir()) {
      <div class="fondo-modal" (click)="auth.pidiendoSalir.set(false)" (keydown.escape)="auth.pidiendoSalir.set(false)">
        <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="salir-titulo" (click)="$event.stopPropagation()">
          <h2 id="salir-titulo">¿Cerrar sesión?</h2>
          <p class="muted" style="text-align:center">Tendrás que ingresar de nuevo con tu correo y tu contraseña.</p>
          <div class="acciones">
            <button class="btn" (click)="auth.cerrar()">Sí, cerrar sesión</button>
            <button class="btn sec" (click)="auth.pidiendoSalir.set(false)">Cancelar</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class PortalLayout {
  auth = inject(AuthService);
  anio = new Date().getFullYear();
  nombre = computed(() => {
    const n = this.auth.sesion()?.nombre_usuario ?? '';
    return this.auth.esMedico() ? `Dr(a). ${n}` : n;
  });
  ini = computed(() => iniciales(this.auth.sesion()?.nombre_usuario ?? ''));
  enlaces = computed<Enlace[]>(() => this.auth.esMedico()
    ? [
        { ruta: '/medico/bandeja', texto: 'Bandeja', icono: 'bandeja' },
        { ruta: '/medico/pacientes', texto: 'Pacientes', icono: 'pacientes' },
        { ruta: '/medico/recetas', texto: 'Recetas emitidas', icono: 'emitidas' },
        { ruta: '/medico/catalogo', texto: 'Catálogo', icono: 'catalogo' },
        { ruta: '/medico/perfil', texto: 'Mi perfil', icono: 'usuario' },
      ]
    : [
        { ruta: '/paciente/inicio', texto: 'Inicio', icono: 'inicio' },
        { ruta: '/paciente/recetas', texto: 'Mis recetas', icono: 'recetas' },
        { ruta: '/paciente/solicitudes', texto: 'Solicitudes', icono: 'solicitudes' },
        { ruta: '/paciente/historial', texto: 'Mi historial', icono: 'historial' },
        { ruta: '/paciente/perfil', texto: 'Mi perfil', icono: 'usuario' },
      ]);
}
