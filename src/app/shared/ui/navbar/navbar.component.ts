import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);

  readonly toggleSideMenu = output<void>();

  readonly user = this.authService.currentUser;
  readonly brandName = 'Minera Los Andes';
  readonly brandLocation = 'Faena Principal';
  readonly initials = computed(() => {
    const current = this.user();
    if (!current?.name) {
      return '?';
    }
    return current.name
      .split(' ')
      .filter(Boolean)
      .map(part => part.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');
  });

  readonly displayName = computed(() => this.user()?.name ?? 'Invitado');
  readonly displayEmail = computed(() => this.user()?.email ?? 'invited@example.com');

  readonly isMenuOpen = signal(false);

  onToggleSideMenu(): void {
    this.toggleSideMenu.emit();
  }

  toggleUserMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  @HostListener('document:click', ['$event'])
  handleOutsideClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target?.closest('[data-navbar-menu]')) {
      this.isMenuOpen.set(false);
    }
  }
}


