import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { StatCardComponent } from '../../shared/ui/stat-card/stat-card.component';
import { StatsService } from '../../core/services/stats.service';
import { CalendarService } from '../../core/services/calendar.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, StatCardComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private readonly statsService = inject(StatsService);
  private readonly calendarService = inject(CalendarService);

  private readonly statsSignal = toSignal(this.statsService.getStats(), {
    initialValue: this.statsService.initialStats
  });

  private readonly calendarSignal = toSignal(this.calendarService.getCalendar(), {
    initialValue: this.calendarService.initialCalendar
  });

  readonly stats = computed(() => this.statsSignal());
  readonly calendarDays = computed(() => this.calendarSignal().days);
  readonly nightShiftSlots = computed(() => this.calendarSignal().nightShift);
  readonly dayShiftSlots = computed(() => this.calendarSignal().dayShift);
  readonly currentMonthLabel = computed(() => this.calendarSignal().monthLabel);
}


