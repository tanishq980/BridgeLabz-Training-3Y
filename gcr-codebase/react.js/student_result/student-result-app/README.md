# Student Result Management System

A React CRUD application built with `useState`, Fetch API, and JSON Server (no `useEffect`).

## Folder Structure

```
student-result-app/
├── db.json
├── package.json
├── public/
│   └── index.html
└── src/
    ├── components/
    │   ├── StudentList.jsx
    │   ├── StudentForm.jsx
    │   └── StudentDetails.jsx
    ├── services/
    │   └── studentService.js
    ├── App.jsx
    ├── index.css
    └── index.js
```

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start JSON Server (Terminal 1):**
   ```bash
   npm run server
   ```
   Runs at `http://localhost:3001/students`.

3. **Start React App (Terminal 2):**
   ```bash
   npm start
   ```
   Opens at `http://localhost:3000`.
