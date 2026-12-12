import { Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

@Component({
  selector: 'lib-validation-error',
  standalone: true,
  templateUrl: './validation-error.html',
})
export class LibValidationError {
  readonly error = input<any[] | undefined>([]);
  
}
