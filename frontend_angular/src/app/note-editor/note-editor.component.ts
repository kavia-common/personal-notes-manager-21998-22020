import { Component, OnInit } from '@angular/core';
import { NotesService, AppNote } from '../services/notes.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// PUBLIC_INTERFACE
@Component({
  selector: 'app-note-editor',
  templateUrl: './note-editor.component.html',
  styleUrl: './note-editor.component.css',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class NoteEditorComponent implements OnInit {
  note: AppNote | null = null;
  form: FormGroup;
  editing = false;

  constructor(private notesSvc: NotesService, private fb: FormBuilder) {
    // Must assign after fb exists!
    this.form = this.fb.group({
      title: [''],
      body: ['']
    });
  }

  ngOnInit() {
    this.refresh();
    this.notesSvc.activeIdChanged.subscribe(_ => this.refresh());
  }

  refresh() {
    this.note = this.notesSvc.getActive();
    // If no notes exist yet, clear out form
    if (!this.note) {
      this.form.setValue({ title: '', body: '' });
      this.editing = false;
      return;
    }
    this.form.setValue({ title: this.note.title, body: this.note.body });
    this.editing = false;
  }

  startEdit() { this.editing = true; }
  cancelEdit() {
    this.refresh();
    this.editing = false;
  }

  save() {
    if (!this.note) {
      // New note case
      this.notesSvc.createNote(this.form.value.title, this.form.value.body);
    } else {
      this.notesSvc.updateNote(this.note.id, this.form.value.title, this.form.value.body);
    }
    this.editing = false;
  }

  delete() {
    if (this.note && confirm('Delete this note?')) {
      this.notesSvc.deleteNote(this.note.id);
      this.editing = false;
    }
  }
}
