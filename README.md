# Course Map

An interactive subway map of my undergraduate courses in geography and data science.

## How it's organized

| Folder | Contents |
|---|---|
| `src/data` | The courses, subject lines, and semesters |
| `src/map` | Positions and paths for drawing the map |
| `src/components` | The map, legend, course details and buttons |
| `scripts` | A check for mistakes in the course data |

Built with React, TypeScript and Vite, and published with GitHub Pages.

## Run it

```sh
npm install
npm run dev
```

To change what the map shows, edit the files in `src/data`, then run `npm run check`.
