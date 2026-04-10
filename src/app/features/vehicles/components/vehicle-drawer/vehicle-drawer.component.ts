import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleFormBody } from '../vehicle-form-body/vehicle-form-body.component';
import { VehiclesStore } from '../../../../core/store/vehicles.store';
import { Vehicle } from '../../../../core/models/vehicle.model';

@Component({
  selector: 'app-vehicle-drawer',
  imports: [CommonModule, ReactiveFormsModule, VehicleFormBody],
  templateUrl: './vehicle-drawer.component.html',
  styleUrl: './vehicle-drawer.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class VehicleDrawer implements OnInit {
  private formBuilder = inject(FormBuilder);
  private store = inject(VehiclesStore);

  isEdit = false;
  vehicleId: string | null = null;

  constructor(@Inject('DRAWER_DATA') public data: any) {
    const vehicle: Vehicle | null = data?.vehicle ?? null;
    this.isEdit = !!vehicle;
    this.vehicleId = vehicle?.id ?? null;

    this.form.patchValue({
      placa: vehicle?.placa ?? '',
      chassi: vehicle?.chassi ?? '',
      renavam: vehicle?.renavam ?? '',
      modelo: vehicle?.modelo ?? '',
      marca: vehicle?.marca ?? '',
      ano: vehicle?.ano ?? new Date().getFullYear(),
    });
  }

  form = this.formBuilder.nonNullable.group({
    placa: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/)
      ],
    ],
    chassi: ['', [Validators.required, Validators.minLength(10)]],
    renavam: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    marca: ['', [Validators.required, Validators.minLength(2)]],
    ano: [
      new Date().getFullYear(),
      [
        Validators.required,
        Validators.min(1900),
        Validators.max(new Date().getFullYear() + 1),
      ],
    ],
  });

  ngOnInit() {
    this.setupPlacaUppercase();
  }

  private setupPlacaUppercase(): void {
    this.form.controls.placa.valueChanges.subscribe(value => {
      if (!value) return;

      const upper = value.toUpperCase();

      if (value !== upper) {
        this.form.controls.placa.setValue(upper, { emitEvent: false });
      }
    });
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.form.disable();

    try {
      if (this.isEdit && this.vehicleId) {
        await this.store.update(this.vehicleId, this.form.getRawValue());
      } else {
        await this.store.create(this.form.getRawValue());
      }

      this.close();
    } finally {
      this.form.enable();
    }
  }

  close() {
    this.data?.close?.();
  }
}
