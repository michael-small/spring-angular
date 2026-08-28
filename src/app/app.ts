import { Component, signal, inject, effect } from '@angular/core';
import { BasicStore } from './store';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  template: `
    <h1>SpringBoot practice</h1>
    <p>{{ store.basicResponseValue() }}</p>
  `,
})
export class App {
  protected store = inject(BasicStore);

  constructor() {
    effect(() => {
      console.log(this.store.basicResponseValue());
    });
  }
}
