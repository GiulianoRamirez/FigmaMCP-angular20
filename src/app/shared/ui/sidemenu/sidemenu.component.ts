import { ChangeDetectionStrategy, Component, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidemenu',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidemenu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SideMenuComponent {
  readonly menuItemClick = output<void>();

  readonly menuItems = signal([
    { label: 'Dashboard', path: '/app/dashboard', icon: 'dashboard', exact: false },
    { label: 'Personas', path: '/app/personas', icon: 'personas', exact: false },
    { label: 'Turnos', path: '/app/turnos', icon: 'turnos', exact: false },
    { label: 'Reportes', path: '/app/reportes', icon: 'reportes', exact: false }
  ]);

  readonly alert = {
    title: 'Alerta de Seguridad',
    description: 'Revisión programada de equipos en Sector B a las 14:00',
    icon: '/assets/ui/sidemenu/alert.svg'
  } as const;

  onMenuItemClick(): void {
    this.menuItemClick.emit();
  }
}


