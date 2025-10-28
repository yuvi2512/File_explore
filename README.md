# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Vite React File Explorer


A simple file explorer built with React + Vite. Features:


- Tree view for folders and files
- View file contents and edit
- Create, rename, delete files and folders
- Basic validation and error messages
- Redux Toolkit for state management


## Run locally


1. Install deps: `npm install`
2. Start dev server: `npm run dev`
3. Open `http://localhost:5173`


## Notes
- Project uses a JSON mock (`src/data.jsx`) as initial file system.
- Drag-and-drop and full-text search are intentionally left as optional bonus tasks; can add on request.