import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TreeViewComponent } from './tree-view/tree-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,TreeViewComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-hierarchical-tree';
  tree = {
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"],
  }
}
