import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { suggestTerms } from './utils/suggestion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'suggestion-app';

  search: string = '';

  results: any[] = [];

  words: string[] = [
    'gros',
    'gras',
    'graisse',
    'agressif',
    'go',
    'ros',
    'gro'
  ];

    onSearch(): void {

    this.results = suggestTerms(
      this.search,
      this.words,
      2//limite de suggestion
    );
  }
}