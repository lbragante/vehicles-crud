import { Injectable } from '@angular/core';
import { Vehicle } from '../models/vehicle.model';
import { environment } from '../../../environments/environment';


function randomDelay() {
    if (!environment.enableMockDelay) return 0;
    return 400 + Math.random() * 700;
}

@Injectable({ providedIn: 'root' })
export class VehicleApiMock {
    private enableRandomErrors = false;

    private vehicles: Vehicle[] = [
        {
            id: crypto.randomUUID(),
            placa: 'ABC1D23',
            chassi: '9BWZZZ377VT004251',
            renavam: '12345678901',
            modelo: 'Civic',
            marca: 'Honda',
            ano: 2020,
        },
        {
            id: crypto.randomUUID(),
            placa: 'XYZ9Z99',
            chassi: '8APZZZ377VT009999',
            renavam: '98765432100',
            modelo: 'Corolla',
            marca: 'Toyota',
            ano: 2022,
        },
    ];

    async list(): Promise<Vehicle[]> {
        await this.sleep();
        return structuredClone(this.vehicles);
    }

    async create(data: Omit<Vehicle, 'id'>): Promise<Vehicle> {
        await this.sleep();
        this.simulateRandomError();

        const created: Vehicle = {
            ...data,
            id: crypto.randomUUID(),
        };

        this.vehicles.unshift(created);
        return structuredClone(created);
    }

    async update(id: string, data: Omit<Vehicle, 'id'>): Promise<Vehicle> {
        await this.sleep();
        this.simulateRandomError();

        const index = this.vehicles.findIndex(v => v.id === id);
        if (index === -1) throw new Error('Veículo não encontrado.');

        const updated: Vehicle = { ...data, id };
        this.vehicles[index] = updated;

        return structuredClone(updated);
    }

    async delete(id: string): Promise<void> {
        await this.sleep();
        this.simulateRandomError();

        const index = this.vehicles.findIndex(v => v.id === id);
        if (index === -1) throw new Error('Veículo não encontrado.');

        this.vehicles.splice(index, 1);
    }

    private async sleep() {
        await new Promise(resolve => setTimeout(resolve, randomDelay()));
    }

    private simulateRandomError() {
        if (!this.enableRandomErrors) return;
        
        if (Math.random() < 0.15) {
            throw new Error('Erro inesperado no servidor (mock).');
        }
    }
}