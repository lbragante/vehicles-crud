import { Injectable, computed, inject, signal } from '@angular/core';
import { Vehicle } from '../models/vehicle.model';
import { VehicleApiMock } from '../services/vehicle.api.mock';

type VehicleFormData = Omit<Vehicle, 'id'>;

@Injectable({ providedIn: 'root' })
export class VehiclesStore {

    private api = inject(VehicleApiMock);

    private _vehicles = signal<Vehicle[]>([]);
    private _error = signal<string | null>(null);

    vehicles = this._vehicles.asReadonly();
    error = this._error.asReadonly();

    total = computed(() => this._vehicles().length);

    async load() {
        try {
            this._error.set(null);
            const list = await this.api.list();
            this._vehicles.set(list);
        } catch (e: any) {
            this._error.set(e?.message ?? 'Erro ao carregar veículos.');

        }
    }

    async create(data: VehicleFormData) {
        try {
            const created = await this.api.create(data);
            this._vehicles.update(list => [created, ...list]);
            return created;
        } catch (e: any) {
            throw e;
        }
    }

    async update(id: string, data: VehicleFormData) {
        try {
            const updated = await this.api.update(id, data);

            this._vehicles.update(list =>
                list.map(v => (v.id === id ? updated : v))
            );

            return updated;
        } catch (e: any) {

            throw e;
        }
    }

    async delete(id: string) {
        try {
            await this.api.delete(id);
            this._vehicles.update(list => list.filter(v => v.id !== id));
        } catch (e: any) {
            throw e;
        }
    }
}