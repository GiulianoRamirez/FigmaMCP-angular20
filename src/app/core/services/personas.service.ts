import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { PersonCard } from '../../shared/ui/person-card/person-card.component';

@Injectable({ providedIn: 'root' })
export class PersonasService {
  private readonly http = inject(HttpClient);

  private readonly mockPersonas: PersonCard[] = [
    {
      id: '1',
      name: 'Carlos Mendoza',
      role: 'Operador',
      roleChipClass: 'bg-blue-100 text-blue-800',
      status: 'Disponible',
      statusChipClass: 'bg-emerald-100 text-emerald-900',
      sector: 'Planta - Sector A',
      shift: 'Turno: Día'
    },
    {
      id: '2',
      name: 'Ana García',
      role: 'Supervisor',
      roleChipClass: 'bg-orange-200 text-orange-500',
      status: 'Ocupado',
      statusChipClass: 'bg-amber-100 text-amber-800',
      sector: 'Rajo - Sector B',
      shift: 'Turno: Noche'
    },
    {
      id: '3',
      name: 'Luis Rodríguez',
      role: 'Ingeniero',
      roleChipClass: 'bg-indigo-200 text-indigo-500',
      status: 'Ausente',
      statusChipClass: 'bg-red-200 text-red-800',
      sector: 'Mantención - Taller',
      shift: 'Turno: Día'
    },
    {
      id: '4',
      name: 'María López',
      role: 'Operador',
      roleChipClass: 'bg-blue-100 text-blue-800',
      status: 'Disponible',
      statusChipClass: 'bg-emerald-100 text-emerald-900',
      sector: 'Planta - Sector C',
      shift: 'Turno: Noche'
    },
    {
      id: '5',
      name: 'Pedro Sánchez',
      role: 'Supervisor',
      roleChipClass: 'bg-orange-200 text-orange-500',
      status: 'Ocupado',
      statusChipClass: 'bg-amber-100 text-amber-800',
      sector: 'Rajo - Sector A',
      shift: 'Turno: Día'
    },
    {
      id: '6',
      name: 'Carmen Torres',
      role: 'Ingeniero',
      roleChipClass: 'bg-indigo-200 text-indigo-500',
      status: 'Disponible',
      statusChipClass: 'bg-emerald-100 text-emerald-900',
      sector: 'Mantención - Oficina',
      shift: 'Turno: Noche'
    }
  ];

  readonly initialPersonas = this.mockPersonas;

  getPersonas(): Observable<PersonCard[]> {
    // return this.http.get<PersonCard[]>('URL_PERSONAS_ENDPOINT');
    return of(this.mockPersonas);
  }
}


