import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VehiclesStore } from './core/store/vehicles.store';
import { CommonModule } from '@angular/common';
import { LoadingService } from './core/services/loading.service';
import { Spinner } from './shared/ui/spinner/spinner.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Spinner],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vehicles-crud');
  loading = inject(LoadingService);
}
