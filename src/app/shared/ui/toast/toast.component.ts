import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Toast {
  toastService = inject(ToastService);
}
