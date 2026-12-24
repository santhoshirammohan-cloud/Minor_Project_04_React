# Minor Project 04 – To-Do App + Notes App

Two independent React applications built with Vite, as required by the Week 04 Minor Project brief.

## Applications

### 1. To-Do App (`todo-app/`)
- Add, edit, delete, and complete tasks
- All / Pending / Completed filters
- Optional due dates
- Local Storage persistence
- Responsive layout

### 2. Notes App (`notes-app/`)
- Create, edit, and delete notes
- Search notes by title or content
- Categories
- Created/updated timestamps
- Local Storage persistence
- Responsive layout

## Technologies
- React
- Vite
- JavaScript (ES6+)
- CSS
- Browser Local Storage

## Run the applications

You need Node.js and npm installed.

Open a terminal in the project folder.

### To-Do App
```bash
cd todo-app
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

### Notes App
Open a second terminal:
```bash
cd notes-app
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5174 if the first app is running).

## React and JavaScript concepts demonstrated
- Functional components and JSX
- Props and reusable components
- `useState` for state management
- `useEffect` for saving data to Local Storage
- Event handling and conditional rendering
- List rendering with `.map()`
- Array methods: `.filter()` and `.find()`
- Arrow functions, template literals, `const`/`let`, destructuring, spread operator
- Object updates using immutable state patterns

## Project structure
```text
Minor_Project_04_React/
├── README.md
├── todo-app/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       └── components/
│           ├── TaskForm.jsx
│           ├── TaskItem.jsx
│           └── FilterBar.jsx
└── notes-app/
    ├── index.html
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        └── components/
            ├── NoteForm.jsx
            ├── NoteCard.jsx
            └── SearchBar.jsx
```

## Before submission
1. Run both applications and test every feature.
2. Add your own screenshots to this README if desired.
3. Replace/add your name and course details if your instructor expects them.
4. Push this folder to a GitHub repository and submit the repository URL through the LMS Google Form.

> This is a starter submission package. Review the code, run it locally, and make sure you can explain the components and hooks used.
