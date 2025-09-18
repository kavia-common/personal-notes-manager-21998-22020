import { Component, Output, EventEmitter } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// PUBLIC_INTERFACE
@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class TopbarComponent {
  query = '';
  @Output() search = new EventEmitter<string>();
  @Output() addNote = new EventEmitter<void>();

  onSearch() {
    this.search.emit(this.query);
  }
  onAddNote() {
    this.addNote.emit();
  }
}
