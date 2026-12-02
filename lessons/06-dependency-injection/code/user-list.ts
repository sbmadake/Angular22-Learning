import { Component, inject } from '@angular/core';
import { API_URL } from './api-config';
import { Logger } from './logger';

@Component({
  selector: 'app-user-list',
  template: `<p>API base: {{ api }}</p>`,
})
export class UserList {
  private logger = inject(Logger);
  api = inject(API_URL);

  constructor() {
    this.logger.log('UserList created');
  }
}
