import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-detail',
  template: `
    <h2>User #{{ id() }}</h2>
    <p>Tab: {{ tab() ?? 'overview' }}</p>
  `,
})
export class UserDetail {
  id = input.required<string>();   // from :id
  tab = input<string>();           // from ?tab=
}
