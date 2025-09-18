# Ocean Professional Angular Notes App

This is a modern, minimalist Angular application ("Ocean Professional" theme) for personal note-taking:

## Features

- Sidebar navigation for folders/tags
- Main area includes:  
  - List of notes (select to view/edit)
  - Rich text editor for notes
- Top bar:  
  - Add Note
  - Search notes
- CRUD operations on notes with local persistence (localStorage)
- Responsive, modern UI with rounded corners, gradients, clean icons/font, and smooth transitions
- Core colors:  
  - Primary (Ocean blue): `#2563EB`
  - Amber/Success: `#F59E0B`
  - Error: `#EF4444`
  - Background: `#f9fafb`
- Easily extendable for external backend/databases

## Structure

- `app/sidebar/` : Navigation for folders/tags
- `app/topbar/` : Title, search, and add-note actions
- `app/notes-list/` : All notes listing (selectable)
- `app/note-editor/` : Note details and editing
- `app/services/notes.service.ts` : LocalStorage CRUD. Swap with external backend via service abstraction.

## Theming

- All styles use CSS custom properties for colors and radii (see `:root`).
- Minimal, modern feel with subtle shadows and transitions.

## Running

See the main `README.md` for ng/Angular CLI instructions.
