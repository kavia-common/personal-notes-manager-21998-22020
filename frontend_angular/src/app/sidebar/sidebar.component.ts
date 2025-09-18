import { Component, EventEmitter, Output } from '@angular/core';

// A Folder/Tag type for navigation
export interface NavLabel {
  name: string;
  type: 'folder' | 'tag' | 'all';
  active: boolean;
}

import { CommonModule } from '@angular/common';

// PUBLIC_INTERFACE
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  standalone: true,
  imports: [CommonModule]
})
export class SidebarComponent {
  navLabels: NavLabel[] = [
    { name: 'All Notes', type: 'all', active: true },
    { name: 'Personal', type: 'folder', active: false },
    { name: 'Work', type: 'folder', active: false },
    { name: 'Ideas', type: 'folder', active: false }
    // Dynamically loaded tags/folders can be added later
  ];

  @Output() navChange = new EventEmitter<NavLabel>();

  setActive(label: NavLabel) {
    for (const l of this.navLabels) l.active = false;
    label.active = true;
    this.navChange.emit(label);
  }
}
