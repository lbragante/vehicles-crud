import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Input, Output } from '@angular/core';
import { Vehicle } from '../../../../core/models/vehicle.model';
import { PlateFormatPipe } from '../../../../core/pipes/plate-format.pipe';

@Component({
  selector: 'app-vehicle-card',
  imports: [PlateFormatPipe],
  templateUrl: './vehicle-card.component.html',
  styleUrl: './vehicle-card.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class VehicleCard {
  @Input({ required: true }) vehicle!: Vehicle;

  @Output() edit = new EventEmitter<Vehicle>();
  @Output() remove = new EventEmitter<Vehicle>();
}
