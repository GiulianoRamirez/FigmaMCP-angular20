import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PersonCard {
  id: string;
  name: string;
  role: string;
  roleChipClass: string;
  status: string;
  statusChipClass: string;
  sector: string;
  shift: string;
  avatarUrl?: string;
}

@Component({
  selector: 'app-person-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './person-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PersonCardComponent {
  @Input({ required: true }) persona!: PersonCard;
}


