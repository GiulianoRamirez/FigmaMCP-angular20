import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../shared/ui/navbar/navbar.component';
import { SideMenuComponent } from '../../shared/ui/sidemenu/sidemenu.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SideMenuComponent],
  templateUrl: './app-shell.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppShellComponent {
  readonly isSideMenuOpen = signal(false);

  toggleSideMenu(): void {
    this.isSideMenuOpen.update(value => !value);
  }

  closeSideMenu(): void {
    this.isSideMenuOpen.set(false);
  }
}


