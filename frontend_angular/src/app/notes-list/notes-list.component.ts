import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { NotesService, AppNote } from '../services/notes.service';

import { CommonModule } from '@angular/common';

// PUBLIC_INTERFACE
@Component({
  selector: 'app-notes-list',
  templateUrl: './notes-list.component.html',
  styleUrl: './notes-list.component.css',
  standalone: true,
  imports: [CommonModule]
})
export class NotesListComponent implements OnInit {
  notes: AppNote[] = [];
  selectedId: string | null = null;

  @Output() noteSelected = new EventEmitter<AppNote>();

  constructor(private notesSvc: NotesService) {}

  ngOnInit() {
    this.refresh();
    this.notesSvc.change.subscribe(() => this.refresh());
  }

  refresh() {
    this.notes = this.notesSvc.getNotes();
    if (this.selectedId && !this.notes.some(n => n.id === this.selectedId)) {
      this.selectedId = null;
    }
  }

  selectNote(note: AppNote) {
    this.selectedId = note.id;
    this.noteSelected.emit(note);
    this.notesSvc.setActive(note.id);
  }
}
