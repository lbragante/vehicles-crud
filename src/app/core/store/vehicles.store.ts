import { Injectable, computed, inject, signal } from '@angular/core';
import { Vehicle } from '../models/vehicle.model';
import { VehicleApiMock } from '../services/vehicle.api.mock';
import { LoadingService } from '../services/loading.service';
import { ToastService } from '../services/toast.service';

type VehicleFormData = Omit<Vehicle, 'id'>;

@Injectable({ providedIn: 'root' })
export class VehiclesStore {

    private api = inject(VehicleApiMock);
    private loading = inject(LoadingService);
    private toast = inject(ToastService);

    private _vehicles = signal<Vehicle[]>([]);
    private _error = signal<string | null>(null);

    vehicles = this._vehicles.asReadonly();
    error = this._error.asReadonly();

    total = computed(() => this._vehicles().length);

    async load() {
        try {
            this.loading.show();
            this._error.set(null);
            const list = await this.api.list();
            this._vehicles.set(list);
        } catch (e: any) {
            this._error.set(e?.message ?? 'Erro ao carregar veículos.');
            this.toast.error(this._error()!);
        } finally {
            this.loading.hide();
        }
    }

    async create(data: VehicleFormData) {
        try {
            this.loading.show();
            const created = await this.api.create(data);
            this._vehicles.update(list => [created, ...list]);
            this.toast.success('Veículo cadastrado com sucesso!');
            return created;
        } catch (e: any) {
            throw e;
        } finally {
            this.loading.hide();
        }
    }

    async update(id: string, data: VehicleFormData) {
        try {
            this.loading.show();
            const updated = await this.api.update(id, data);

            this._vehicles.update(list =>
                list.map(v => (v.id === id ? updated : v))
            );

            this.toast.success('Veículo atualizado com sucesso!');
            return updated;
        } catch (e: any) {
            this.toast.error(e?.message ?? 'Erro ao atualizar veículo.');
            throw e;
        } finally {
            this.loading.hide();
        }
    }

    async delete(id: string) {
        try {
            this.loading.show();
            await this.api.delete(id);
            this._vehicles.update(list => list.filter(v => v.id !== id));
            this.toast.success('Veículo removido com sucesso!');
        } catch (e: any) {
            this.toast.error(e?.message ?? 'Erro ao remover veículo.');
            throw e;
        } finally {
            this.loading.hide();
        }
    }
}