import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ng-ssr');

  protected readonly text = signal('');

  protected addText() {
    this.text.set(this.text() + 'Testo aggiunto!');
  }
}
