# ciel-learn

Structured Dicoding-style curriculum repository for **Ciel Life OS (`/learn`)**.  
Content lives as Markdown, Quiz JSON, and Lab JSON fetched over GitHub + cached by Next.js (**0 MB in Neon DB**). Learner notes are stored inside Ciel's built-in **Saku Catatan Materi** (`life.learning_notes` + `.md` export).

## Structure

```text
ciel-learn/
├── catalog.json
├── scripts/
│   └── validate-learn.mjs
└── courses/
    ├── react-web-apps/
    ├── postgres-neon-sql/
    └── english-speaking/
```

## Validate

```bash
node scripts/validate-learn.mjs
```
