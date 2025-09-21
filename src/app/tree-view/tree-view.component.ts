import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tree-view',
  standalone: true,
  imports: [TreeViewComponent,CommonModule],
  templateUrl: './tree-view.component.html',
  styleUrl: './tree-view.component.scss'
})
export class TreeViewComponent {
  @Input() treeData: { [key: string]: string[] } = {};
  @Input() currentNode: string|null = null;

  treeEntries: [string, string[]][] = [];

  ngOnInit() {
    if(this.currentNode === null) {
      const allChildren = new Set(Object.values(this.treeData).flat());
      const roots = Object.keys(this.treeData).filter(k => !allChildren.has(k));
      this.treeEntries = roots.map(r => [r, this.treeData[r] || []]);
    }
    else {
      if(this.treeData[this.currentNode]) {
        this.treeEntries = (this.treeData[this.currentNode] || []).map(child => [child, this.treeData[child] || []]);
      }
    }
  }

  hasChildren(nodeKey: string): boolean {
    return this.treeData[nodeKey] && this.treeData[nodeKey].some(child => child !== '');
  }
}
