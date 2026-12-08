import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { CDFlashingDirective } from '@angular-challenges/shared/directives';
import { MatListItem } from '@angular/material/list';

@Component({
  selector: 'app-person',
  imports: [CDFlashingDirective, MatListItem],
  template: `
    <mat-list-item cd-flash class="text-orange-500">
      <div class="flex justify-between">
        <h3 title="Name">
          {{ name() }}
        </h3>
      </div>
    </mat-list-item>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonComponent {
  name = input.required<string>();
}
