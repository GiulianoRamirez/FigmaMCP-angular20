import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type ViewMode = 'day' | 'week' | 'month';

interface Shift {
  time: string;
  slots: Record<string, string>;
}

@Component({
  selector: 'app-turnos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './turnos.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TurnosComponent {
  readonly viewMode = signal<ViewMode>('week');
  readonly currentDate = signal(new Date(2025, 8, 1)); // Septiembre 2025

  readonly weekDays = computed(() => [
    'dom, 31 ago',
    'lun, 1 sept',
    'mar, 2 sept',
    'mié, 3 sept',
    'jue, 4 sept',
    'vie, 5 sept',
    'sáb, 6 sept'
  ]);

  readonly shifts = computed<Shift[]>(() => [
    {
      time: '06:00-14:00',
      slots: {}
    },
    {
      time: '14:00-22:00',
      slots: {}
    },
    {
      time: '22:00-06:00',
      slots: {}
    }
  ]);

  readonly currentPeriodLabel = computed(() => {
    const date = this.currentDate();
    const monthNames = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    return `${monthNames[date.getMonth()]} de ${date.getFullYear()}`;
  });

  setView(mode: ViewMode): void {
    this.viewMode.set(mode);
  }

  previousPeriod(): void {
    const current = this.currentDate();
    this.currentDate.set(new Date(current.getFullYear(), current.getMonth() - 1, 1));
  }

  nextPeriod(): void {
    const current = this.currentDate();
    this.currentDate.set(new Date(current.getFullYear(), current.getMonth() + 1, 1));
  }
}


