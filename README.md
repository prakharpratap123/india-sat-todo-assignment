# Todo Application (Assignment India Sat) (Vite + React + TypeScript)

This is a responsive todo application (frontend based) built using React(Vite) with Typescript and css. Here local storage is being used to maintain the state of the application.

The application has 3 columns layout. Left one for filter and navigation, center one for task listing and adding task and right one for task details. It also has search bar in left column and edit/delete option in right column. Responsive across desktop, tablet and mobile devices. 

## Working explaination of the application

1. **(CRUD)**:
   - **Create**: Add a task inline via the `+ Add a new task` field.
   - **Read**: List all tasks sorted in reverse chronological order (newest first). Task filter by category and search is also enabled.
   - **Update**: Edit a task's title, description, category list type in the details pane. Mark tasks as done/undone via checkbox toggle. One can't edit tasks marked as done.
   - **Delete**: Remove a task directly using the delete option in the details panel.A confirmation modal has been added for it.
2. **Real-time Search**: Tasks can be searched by title using search filter.
3. **Local Storage Persistence**: Task states are synchronized to local storage. Data is retained upon page refresh.
4. **Validations**:
   - Title is required (non-empty) and limited to 120 characters.
   - Description is limited to 1000 characters.
   - Warning texts,modal and toast are used to enhance UX.
5. **Mobile Responsiveness**:
   - Layout transitions smoothly to mobile view for screen width below `768px`.
   - Side navigation slides out side modal, accessible from top hamburger button.
   - Selecting/clicking a task navigates directly to the details view, complete with a "Back" button to return to the task list.
6. **Tests**: Includes an integration tests verifying user behaviour for CRUD operations, filtering, validation, and localStorage persistence.


## Prerequisites

- Please have Node.js and npm installed on your system.


## Getting Started

After installing dependencies with `npm install` or `npm i`, the application can be run using `npm run dev`.

The application will run at "http://localhost:5173" on browser.


