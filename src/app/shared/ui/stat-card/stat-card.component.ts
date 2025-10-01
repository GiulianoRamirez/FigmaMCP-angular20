import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatCardComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) value!: string;
  @Input() delta?: string;
  @Input() deltaClass = 'text-emerald-600';
  @Input() iconSrc?: string;
  @Input() iconAlt = '';
  @Input() iconBgClass = 'bg-blue-100';
}


