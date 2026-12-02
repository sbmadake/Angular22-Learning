import { Component } from '@angular/core';

@Component({
  selector: 'app-defer-example',
  template: `
    <h2>Scroll down…</h2>
    <div style="height: 120vh"></div>

    @defer (on viewport) {
      <p>🎉 Deferred content loaded on demand.</p>
    } @placeholder {
      <p>Placeholder</p>
    } @loading (minimum 300ms) {
      <p>Loading…</p>
    }
  `,
})
export class DeferExample {}
