import { TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { PersonComponent } from './person.component';
import { TextInputComponent } from './text-input.component';

@Component({
  selector: 'app-person-list',
  imports: [
    FormsModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    TitleCasePipe,
    PersonComponent,
    TextInputComponent,
  ],
  template: `
    <h1 class="text-center font-semibold" title="Title">
      {{ title() | titlecase }}
    </h1>

    <app-text-input
      [placeholder]="'Put new text here'"
      (confirmed)="saveName($event)" />

    <mat-list class="flex w-full">
      @if (names()?.length === 0) {
        <div class="empty-list-label">Empty list</div>
      }
      @for (name of names(); track name) {
        <app-person [name]="name" />
      }
      @if (names()?.length !== 0) {
        <mat-divider></mat-divider>
      }
    </mat-list>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'w-full flex flex-col items-center',
  },
})
export class PersonListComponent {
  names = input<string[]>([]);
  title = input('');

  label = '';

  saveName(name: string): void {
    this.names()?.unshift(name);
  }
}
