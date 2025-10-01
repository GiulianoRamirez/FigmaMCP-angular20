import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface CalendarData {
  monthLabel: string;
  days: string[];
  nightShift: string[];
  dayShift: string[];
}

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private readonly http = inject(HttpClient);

  private readonly mockCalendar: CalendarData = {
    monthLabel: 'septiembre de 2025',
    days: ['dom, 31 ago', 'lun, 1 sept', 'mar, 2 sept', 'mié, 3 sept', 'jue, 4 sept', 'vie, 5 sept', 'sáb, 6 sept'],
    nightShift: ['Disponible', 'Disponible', 'Disponible', 'Disponible', 'Disponible', 'Disponible', 'Disponible'],
    dayShift: ['Disponible', 'Disponible', 'Disponible', 'Disponible', 'Disponible', 'Disponible', 'Disponible']
  };

  readonly initialCalendar = this.mockCalendar;

  getCalendar(): Observable<CalendarData> {
    // return this.http.get<CalendarData>('URL_CALENDAR_ENDPOINT');
    return of(this.mockCalendar);
  }
}


