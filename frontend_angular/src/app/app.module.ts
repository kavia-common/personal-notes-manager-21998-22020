import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
import { NotesListComponent } from './notes-list/notes-list.component';
import { NoteEditorComponent } from './note-editor/note-editor.component';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule
  ],
  declarations: [
    AppComponent,
    SidebarComponent,
    TopbarComponent,
    NotesListComponent,
    NoteEditorComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
