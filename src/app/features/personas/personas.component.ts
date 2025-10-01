import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { PersonCard, PersonCardComponent } from '../../shared/ui/person-card/person-card.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { PersonasService } from '../../core/services/personas.service';

@Component({
  selector: 'app-personas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PersonCardComponent],
  templateUrl: './personas.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PersonasComponent {
  private readonly personasService = inject(PersonasService);
  private readonly formBuilder = inject(FormBuilder);

  readonly filterForm = this.formBuilder.nonNullable.group({
    search: [''],
    area: [''],
    location: [''],
    role: [''],
    status: ['']
  });

  readonly personas = toSignal(this.personasService.getPersonas(), {
    initialValue: [] as PersonCard[]
  });

  readonly searchValue = toSignal(this.filterForm.controls.search.valueChanges, {
    initialValue: ''
  });

  readonly areaValue = toSignal(this.filterForm.controls.area.valueChanges, {
    initialValue: ''
  });

  readonly locationValue = toSignal(this.filterForm.controls.location.valueChanges, {
    initialValue: ''
  });

  readonly roleValue = toSignal(this.filterForm.controls.role.valueChanges, {
    initialValue: ''
  });

  readonly statusValue = toSignal(this.filterForm.controls.status.valueChanges, {
    initialValue: ''
  });

  readonly areaOptions = ['Planta', 'Rajo', 'Mantención'];
  readonly locationOptions = ['Sector A', 'Sector B', 'Sector C', 'Taller', 'Oficina'];
  readonly roleOptions = ['Operador', 'Supervisor', 'Ingeniero'];
  readonly statusOptions = ['Disponible', 'Ocupado', 'Ausente'];

  readonly filteredPersonas = computed(() => {
    const search = this.searchValue().toLowerCase().trim();
    const area = this.areaValue();
    const location = this.locationValue();
    const role = this.roleValue();
    const status = this.statusValue();
    
    let result = this.personas();

    // Filtro por búsqueda de nombre
    if (search) {
      result = result.filter(persona =>
        persona.name.toLowerCase().includes(search)
      );
    }

    // Filtro por área
    if (area) {
      result = result.filter(persona =>
        persona.sector.includes(area)
      );
    }

    // Filtro por ubicación
    if (location) {
      result = result.filter(persona =>
        persona.sector.includes(location)
      );
    }

    // Filtro por rol
    if (role) {
      result = result.filter(persona =>
        persona.role === role
      );
    }

    // Filtro por estado
    if (status) {
      result = result.filter(persona =>
        persona.status === status
      );
    }

    return result;
  });

  readonly resultsLabel = computed(() => `${this.filteredPersonas().length} trabajadores encontrados`);
}


