import { Component } from '@angular/core';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
import { NotesListComponent } from './notes-list/notes-list.component';
import { NoteEditorComponent } from './note-editor/note-editor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// PUBLIC_INTERFACE
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true,
  imports: [
    SidebarComponent,
    TopbarComponent,
    NotesListComponent,
    NoteEditorComponent,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class AppComponent {
  /** This is the entry root component for the Notes app. */
  title = 'Notes';
}
