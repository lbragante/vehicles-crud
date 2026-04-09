import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VehicleApiMock } from './core/services/vehicle.api.mock';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vehicles-crud');

  constructor(private vehicleApi: VehicleApiMock) { }

  async test() {
    try {
      console.log(await this.vehicleApi.list());
    } catch (err) {
      console.error(err);
    }
  }
}
