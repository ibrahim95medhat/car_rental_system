import { Component, input, model, computed, effect } from '@angular/core';
import { ValidationError, FormValueControl } from '@angular/forms/signals';
import { LibValidationError } from '../validation-error/validation-error';
import { controlContainerViewProvider } from '../../utils/control-container.provider';

@Component({
  selector: 'lib-input',
  standalone: true,
  imports: [LibValidationError],
  viewProviders: [controlContainerViewProvider],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export class LibInput implements FormValueControl<any> {
  // Required by FormValueControl
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value = model<any>(undefined);

  // Two-way: FormField reads & writes touched (blur sets it to true)
  touched = model<boolean>(false);

  // FormField writes these automatically from the field state
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly invalid = input<boolean>(false);
  readonly pending = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly required = input<boolean>(false);
  readonly dirty = input<boolean>(false);
  readonly name = input<string>('');
  readonly min = input<number | undefined>(undefined);
  readonly max = input<number | undefined>(undefined);
  readonly minLength = input<number | undefined>(undefined);
  readonly maxLength = input<number | undefined>(undefined);

  // UI-only inputs
  readonly label = input<string>('');
  readonly type = input<string>('text');
  readonly placeholder = input<string>('');

  x = effect(() => {
    console.log({
      touched: this.touched(),
      errors: this.errors(),
      invalid: this.invalid(),
      pending: this.pending(),
      disabled: this.disabled(),
      readonly: this.readonly(),
      required: this.required(),
      dirty: this.dirty(),
    });
  });

  protected readonly hasError = computed(
    () => this.touched() && this.errors().length > 0,
  );
}
