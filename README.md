# IOE Exam Prep — Tribhuvan University (B.E. 1st Semester)

Unified mobile-first digital textbook and exam prep app for TU IOE engineering students.

## Quick Start
```bash
npm install
npm run dev        # Starts local Vite development server
npm run build      # Strict TypeScript check & optimized static SPA build to dist/
npm run preview    # Previews production static build
```

## Adding a New Subject or Semester
1. Create a subject folder under `src/subjects/<subject-id>/` containing `data/`, visual components, and an `index.ts` exporting a normalized `SubjectModule`.
2. In `src/core/registry.ts`, add the subject metadata and its dynamic `load: () => import('@/subjects/<subject-id>')` to the target semester in `SEMESTERS`.
3. The routing, search index, bottom dock, formula sheets, question bank, and mobile back-button guard automatically include the new subject with zero configuration.
