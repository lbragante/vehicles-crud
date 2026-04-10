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
}
