import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PlateFormatterService {
  format(value: string | null | undefined): string {
    if (!value) return '';

    const placa = value.toUpperCase().replace(/[^A-Z0-9]/g, '');

    if (placa.length <= 3) return placa;

    return placa.substring(0, 3) + '-' + placa.substring(3);
  }
}
