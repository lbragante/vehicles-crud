import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit } from '@angular/core';
import { VehiclesStore } from '../../../../core/store/vehicles.store';
import { DrawerService } from '../../../../shared/ui/drawer/drawer.service';
import { ConfirmDialogService } from '../../../../shared/ui/confirm-dialog/confirm-dialog.service';
import { VehicleDrawer } from '../../components/vehicle-drawer/vehicle-drawer.component';
import { Vehicle } from '../../../../core/models/vehicle.model';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card.component';
import { PlateFormatterService } from '../../../../core/services/plate-formatter.service';

@Component({
  selector: 'app-vehicles-page',
  imports: [VehicleCard],
  templateUrl: './vehicles-page.component.html',
  styleUrl: './vehicles-page.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class VehiclesPage implements OnInit {
  store = inject(VehiclesStore);
  drawer = inject(DrawerService);
  confirmDialog = inject(ConfirmDialogService);

  constructor(private plateFormatter: PlateFormatterService) {}

  ngOnInit() {
    this.store.load();
  }

  openCreate() {
    const ref = this.drawer.open(VehicleDrawer, {
      close: () => ref.close(),
    });
  }

  openEdit(vehicle: Vehicle) {
    const ref = this.drawer.open(VehicleDrawer, {
      vehicle,
      close: () => ref.close(),
    });
  }

  async confirmDelete(vehicle: Vehicle) {
    const ok = await this.confirmDialog.confirm(
      'Excluir veículo',
      `Tem certeza que deseja excluir o veículo ${vehicle.marca} ${vehicle.modelo} (${this.plateFormatter.format(vehicle.placa)})?`
    );

    if (ok) {
      await this.store.delete(vehicle.id);
    }
  }
}
