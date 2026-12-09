# Database Security — interactive learning prototype

React 18 + TypeScript + Vite, implemented from the Figma file **UX-Bohdan-Kopcha (Copy)**, page *Prototype*.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Figma frame → code

| Frame | Screen | File |
| --- | --- | --- |
| F1 | Course overview | `src/screens/Dashboard.tsx` |
| F2 | SQL injection lesson | `src/screens/Lesson.tsx` |
| F3 | Knowledge check (+ Radio Field states) | `src/screens/Quiz.tsx` |
| F4 | Correct answer review | `src/screens/QuizCorrect.tsx` |
| F5 / F8 | Incorrect A / Incorrect C review (+ expanded explanation) | `src/screens/QuizIncorrect.tsx` |
| F6 | What to do next | `src/screens/NextSteps.tsx` |
| F7 | Lesson completed | `src/screens/LessonComplete.tsx` |
| F9 | Practice (4 selects + Bottom Frame variants 1–4) | `src/screens/Practice.tsx` |

Shared Figma components: `Global Header`, `Global Sidebar`, `Header Auth`, `Radio Field`, `Select Field`,
buttons, pills and notifications live in `src/components/`. Colors and sizes are CSS variables in
`src/styles/tokens.css`; all copy and quiz/practice answers are in `src/data/course.ts`.

## Flow

F1 → F2 → F3 → **B**: F4 → F9 → F7 → F1 · **A / C**: F5 / F8 → F6 → retry F3 or back to F2.
Topic 04 is marked complete (progress 8% → 17%) when you start practice, and the dashboard reflects it.
