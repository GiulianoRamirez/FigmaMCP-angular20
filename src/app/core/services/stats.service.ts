import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface DashboardStat {
  title: string;
  value: string;
  delta?: string;
  deltaClass: string;
  icon: string;
  iconAlt: string;
  iconBgClass: string;
}

@Injectable({ providedIn: 'root' })
export class StatsService {
  private readonly http = inject(HttpClient);

  private readonly mockStats: DashboardStat[] = [
    {
      title: 'Turnos Cubiertos',
      value: '92%',
      delta: '+3% vs mes anterior',
      deltaClass: 'text-emerald-600',
      icon: '/assets/ui/dashboard/check.svg',
      iconAlt: 'Turnos cubiertos',
      iconBgClass: 'bg-blue-100'
    },
    {
      title: 'Horas Extra',
      value: '156',
      delta: '+8% vs semana anterior',
      deltaClass: 'text-red-600',
      icon: '/assets/ui/dashboard/time.svg',
      iconAlt: 'Horas extra',
      iconBgClass: 'bg-amber-200'
    },
    {
      title: 'Ausencias',
      value: '8',
      delta: '2 más que ayer',
      deltaClass: 'text-red-600',
      icon: '/assets/ui/dashboard/warning.svg',
      iconAlt: 'Ausencias',
      iconBgClass: 'bg-red-100'
    },
    {
      title: 'Trabajadores Activos',
      value: '24',
      delta: '100% disponibilidad',
      deltaClass: 'text-emerald-600',
      icon: '/assets/ui/dashboard/people.svg',
      iconAlt: 'Trabajadores activos',
      iconBgClass: 'bg-emerald-200'
    },
    {
      title: 'Incidentes de Seguridad',
      value: '0',
      delta: '30 días sin incidentes',
      deltaClass: 'text-emerald-600',
      icon: '/assets/ui/dashboard/shield.svg',
      iconAlt: 'Incidentes de seguridad',
      iconBgClass: 'bg-emerald-200'
    },
    {
      title: 'Productividad',
      value: '98%',
      delta: 'Meta: 95%',
      deltaClass: 'text-emerald-600',
      icon: '/assets/ui/dashboard/trending.svg',
      iconAlt: 'Productividad',
      iconBgClass: 'bg-slate-200'
    }
  ];

  readonly initialStats = this.mockStats;

  getStats(): Observable<DashboardStat[]> {
    // return this.http.get<DashboardStat[]>('URL_STATS_ENDPOINT');
    return of(this.mockStats);
  }
}


