import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Metric {
  title: string;
  value: string;
  goal: string;
  delta: string;
  deltaClass: string;
  icon: string;
  iconBgClass: string;
}

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reportes.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportesComponent {
  readonly metrics = signal<Metric[]>([
    {
      title: 'Dotación Actual',
      value: '24',
      goal: '26',
      delta: '-2',
      deltaClass: 'text-[#00A63E]',
      icon: '/assets/ui/reportes/person.svg',
      iconBgClass: 'bg-[#BEDBFF]'
    },
    {
      title: 'Ausencias',
      value: '8',
      goal: '5',
      delta: '+3',
      deltaClass: 'text-[#E7000B]',
      icon: '/assets/ui/reportes/warning.svg',
      iconBgClass: 'bg-[#FFC9C9]'
    },
    {
      title: 'Horas Extra',
      value: '156',
      goal: '120',
      delta: '+36',
      deltaClass: 'text-[#E7000B]',
      icon: '/assets/ui/reportes/clock.svg',
      iconBgClass: 'bg-amber-200'
    },
    {
      title: 'Productividad',
      value: '98%',
      goal: '95%',
      delta: '+3%',
      deltaClass: 'text-[#00A63E]',
      icon: '/assets/ui/reportes/person.svg',
      iconBgClass: 'bg-[#BEDBFF]'
    }
  ]);
}


