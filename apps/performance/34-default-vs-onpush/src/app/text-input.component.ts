import { CDFlashingDirective } from '@angular-challenges/shared/directives';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatInput } from '@angular/material/input';

@Component({
  selector: 'app-text-input',
  imports: [
    CDFlashingDirective,
    MatInput,
    FormsModule,
    CDFlashingDirective,
    CDFlashingDirective,
    MatFormField,
  ],
  template: `
    <mat-form-field class="w-4/5" cd-flash>
      <input
        [placeholder]="placeholder()"
        matInput
        type="text"
        [(ngModel)]="text"
        (keydown)="handleKey($event)" />
    </mat-form-field>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextInputComponent {
  placeholder = input<string>('');
  text = model<string>('');
  confirmed = output<string>();

  handleKey(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.confirmed.emit(this.text());
    }
  }
}
