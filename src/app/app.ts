import { Component } from '@angular/core';
import { CharacterPageComponent } from './character-page/character-page.component';

@Component({
  selector: 'app-root',
  imports: [CharacterPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
