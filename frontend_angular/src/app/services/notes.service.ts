import { Injectable, EventEmitter } from '@angular/core';

export interface AppNote {
  id: string;
  title: string;
  body: string;
  updated: number;
}

const STORAGE_KEY = 'notes__notes';

@Injectable({ providedIn: 'root' })
export class NotesService {
  private notes: AppNote[] = [];
  private activeId: string | null = null;
  change = new EventEmitter<void>();
  activeIdChanged = new EventEmitter<void>();

  constructor() {
    this.load();
  }

  private load() {
    // Load notes from localStorage (only in browser)
    if (typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(STORAGE_KEY);
      if (data) {
        this.notes = JSON.parse(data);
      }
    }
  }

  private save() {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes));
    }
    this.change.emit();
  }

  getNotes(): AppNote[] {
    return [...this.notes].sort((a, b) => b.updated - a.updated);
  }

  setActive(id: string) {
    this.activeId = id;
    this.activeIdChanged.emit();
  }

  getActive(): AppNote | null {
    if (!this.activeId) return this.notes.length ? this.notes[0] : null;
    return this.notes.find(n => n.id === this.activeId) || null;
  }

  // PUBLIC_INTERFACE
  createNote(title: string, body: string) {
    const note: AppNote = {
      id: Math.random().toString(36).substr(2, 9) + Date.now(),
      title,
      body,
      updated: Date.now()
    };
    this.notes.unshift(note);
    this.activeId = note.id;
    this.save();
    this.activeIdChanged.emit();
  }

  // PUBLIC_INTERFACE
  updateNote(id: string, title: string, body: string) {
    const note = this.notes.find(n => n.id === id);
    if (!note) return;
    note.title = title;
    note.body = body;
    note.updated = Date.now();
    this.save();
    this.activeIdChanged.emit();
  }

  // PUBLIC_INTERFACE
  deleteNote(id: string) {
    this.notes = this.notes.filter(n => n.id !== id);
    if (this.activeId === id) this.activeId = this.notes.length ? this.notes[0].id : null;
    this.save();
    this.activeIdChanged.emit();
  }

  // Placeholder methods for backend integration (future ready)
}
