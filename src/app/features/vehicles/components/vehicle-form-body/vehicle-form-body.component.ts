import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-vehicle-form-body',
  imports: [ReactiveFormsModule, NgxMaskDirective],
  templateUrl: './vehicle-form-body.component.html',
  styleUrl: './vehicle-form-body.component.css',
})
export class VehicleFormBody {
  @Input({ required: true }) form!: any;
}
