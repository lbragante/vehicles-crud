import { Component, Inject } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  imports: [],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
})
export class ConfirmDialog {
  constructor(@Inject('CONFIRM_DATA') public data: any) { }
}
