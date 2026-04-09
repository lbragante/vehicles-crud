import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VehiclesStore } from './core/store/vehicles.store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vehicles-crud');

  store = inject(VehiclesStore);

  async ngOnInit() {
    await this.store.load();
  }

  async addVehicle() {
    await this.store.create({
      placa: 'ABC-1234',
      chassi: '9BWZZZ377VT004251',
      renavam: '12345678900',
      modelo: 'Ka',
      marca: 'Ford',
      ano: 2019
    });
  }

  async removeFirst() {
    const first = this.store.vehicles()[0];
    if (first) {
      await this.store.delete(first.id);
    }
  }

  async updateFirst() {
    const first = this.store.vehicles()[0];
    if (!first) return;

    await this.store.update(first.id, {
      placa: first.placa,
      chassi: first.chassi,
      renavam: first.renavam,
      modelo: first.modelo + ' (Atualizado)',
      marca: first.marca,
      ano: first.ano
    });
  }
}
