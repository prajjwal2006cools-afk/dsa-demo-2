# DSA World — Learn by Doing

A responsive React + Vite learning website for six data-structure topics:
- Circular Linked List
- Sparse Matrix
- Binary Tree
- Binary Search Tree
- AVL Tree
- Tree Traversals

Each module includes a real-life analogy, interactive operation controls, live visualization, execution log, algorithm insight, pseudocode toggle, and complexity notes. There is no quiz section.

## Requirements
- Node.js 18 or newer
- npm

## Run locally (Windows PowerShell / macOS / Linux)
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Notes
- All operations run locally in the browser; no backend or API key is needed.
- Sparse matrix coordinates are zero-based. Zero values are not stored.
- The Binary Tree uses level-oriented insertion; BST and AVL use ordered insertion.
- Duplicate values are ignored for ordered trees and linked-list demo operations.
- The interface is responsive for desktop and mobile.
