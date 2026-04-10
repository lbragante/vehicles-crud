import { inject, Pipe, PipeTransform } from '@angular/core';
import { PlateFormatterService } from '../services/plate-formatter.service';

@Pipe({
    name: 'plateFormat',
    standalone: true
})
export class PlateFormatPipe implements PipeTransform {

    plateFormatter = inject(PlateFormatterService);    

    transform(value: string | null | undefined): string {
        return this.plateFormatter.format(value);
    }
}