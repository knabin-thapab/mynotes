# AUDIT FINDINGS: IOE EXAM PREP UNIFICATION

## 1. Input Sources & Inventory

| Subject | Code | Chapters | Topics | Formulas | Exam Qs | Practice | Labs/Practicals | Visuals/Diagrams |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Engineering Mathematics I | ENSH 101 | 5 | 25 | 51 | 11 (Bank) | 14 | - | 16 MathVisuals SVG graphs |
| Engineering Physics | ENSH 102 | 8 | 27 | 19 | 24 (Past) + 22 Deriv + 15 Num + 14 Theory | - | 13 Practicals | SVG PhysicsDiagrams (Parts 1 & 2) |
| Fundamentals of Electrical & Electronics | ENEX 101 | 6 | 20 | 19 | 21 (Exams) | 18 | 11 Labs | Circuit diagrams + Interactive simulators |
| Computer Programming in C | ENCT 101 | 10 | 89 | - | 81 (Exam QA) | 10 Code Examples | 11 Labs | FlowchartDiagram + FinalRevision |

## 2. Asset & Media Audit (`public/assets/aistudio/*`)
- **Grep results:** Zero code references in `src/` or `index.html` load any asset from `public/assets/aistudio/*`.
- **References:** `sourceRef` properties in data files contain text citation strings only (e.g. `1st-sem_Engineering_Physics_1_6c526e95.pdf (pp. 1, 15)`).
- **Decision:** PDFs and photos remain excluded from the build and gitignored under `_sources/`, keeping the final bundle small (<15MB) and fast to deploy.
- **PWA Assets:** Icons (`pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, `apple-touch-icon.png`, `icon.svg`) will be copied from `_sources/cprog/public/` to `public/`.

## 3. Duplicate Component Analysis & Consolidation Plan

| Target Unified Component | Sources Merged | Responsibilities |
| :--- | :--- | :--- |
| `src/components/Rich.tsx` | `MathText.tsx` (enex), `MathBlock.tsx` (math), `MathRenderer.tsx` (physics), `MarkdownRenderer.tsx` (cprog) | Unified KaTeX inline (`$...$`) & display (`$$...$$`), Markdown, C code block highlighting with horizontal scroll & copy button, multi-formula lines. |
| `src/components/Shell.tsx` | `Navbar.tsx` (all), theme toggles, font size controls, breadcrumbs | Fixed/sticky mobile-first header with back button, breadcrumbs, search shortcut, and font-size/theme dropdown. |
| `src/components/BottomNav.tsx` | Bottom tab navigation | Mobile dock: Home (`/`), Subjects (`/sem/1`), Search, Bookmarks, Settings. Safe-area padded. |
| `src/components/SolutionSteps.tsx` | `StepSolutionView.tsx` (math), Numerical solutions (physics/enex), `ExamQA` answers (cprog) | Structured 5-step numerical view: Given → Find → Selected Formula → Step-by-step math → Highlighted Final Answer. |
| `src/components/SearchSheet.tsx` | `SearchModal.tsx` (enex), `SearchResults.tsx` (cprog), global search | Fullscreen / drawer search overlay with lazy index across all 4 subjects, grouped by subject. |
| `src/components/FormulaCard.tsx` | `FormulaBookView.tsx` (math, physics, enex) | Unified formula card displaying LaTeX, symbol definitions, when to use, and exam cues with one-tap copy. |
| `src/components/QuestionCard.tsx` | `ExamBankView.tsx` (math), `QuestionBankView.tsx` (physics), `ExamQuestionCard.tsx` (enex), `ExamQA` (cprog) | Unified card with priority badges, marks, year/session source, collapsible solution steps, and bookmark toggle. |

## 4. Package & Tooling Fixes
- Removed: `express`, `@google/genai`, `dotenv`, `server.ts`, `@types/express`.
- Corrected invalid package versions found in source `package.json` files:
  - `typescript: "^7.0.2"` → `typescript: "^5.7.3"` (TypeScript 7 does not exist on npm).
  - `@types/react: "^19.3.0"` → `@types/react: "^19.0.10"`.
  - `@types/react-dom: "^19.3.0"` → `@types/react-dom: "^19.0.4"`.
  - `@tailwindcss/vite: "^4.3.3"` → `@tailwindcss/vite: "^4.0.9"`.
  - `tailwindcss: "^4.3.3"` → `tailwindcss: "^4.0.9"`.
- Added `react-router-dom: "^7.2.0"` and `vite-plugin-pwa: "^0.21.1"` for full SPA URL routing and offline PWA capability.
