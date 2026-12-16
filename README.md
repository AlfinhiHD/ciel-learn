# ciel-learn

Structured Dicoding-style curriculum repository for **Ciel Life OS (`/learn`)**.  
Content lives as Markdown, Quiz JSON, and Lab JSON loaded locally / from bundled snapshot / over GitHub (**0 MB in Neon DB**). Learner notes are stored inside Ciel's built-in **Saku Catatan Materi** (`life.learning_notes` + `.md` export).

## Courses

```text
ciel-learn/
├── catalog.json
├── scripts/
│   └── validate-learn.mjs
└── courses/
    ├── react-web-apps/
    ├── postgres-neon-sql/
    ├── english-speaking/
    ├── ai-mastery-nol-ke-mahir/          # AI Mastery 1 (Dasar)
    ├── ai-mastery-agent-dan-mcp/         # AI Mastery 2 (Menengah)
    ├── orca-ade-multi-agent/
    ├── investasi-saham-etf-fundamental/  # Finance 1 (Dasar)
    └── trading-teknikal-dan-risiko/      # Finance 2 (Menengah)
```

## Authoring Standards (Summary — Full Spec in `course-architect` Skill)
- **Fundamental-first & anti-mabuk:** Ideal 8–13 item per course (3–4 track); pecah jadi 2 course berjenjang (`Dasar` → `Menengah`) bila topik besar > 15 item.
- **Faktual, detail & visual-first:** Setiap artikel wajib punya minimal 1 ` ```analogi ` (scene SVG sesuai domain di `MarkdownLesson.tsx`), 1 ` ```diagram `, tabel perbandingan bila relevan, gambar/SVG faktual siap zoom Lightbox (`ciel/public/assets/`), dan 2 poin **Saku Catatan (.md)**.
- **Antigravity-first:** Untuk materi MCP/Skills/Agent, sertakan konfigurasi **Google Antigravity** (`mcp_config.json`) & guardrail `Needs approval`.
- **Zero Notion policy:** Seluruh file diverifikasi bebas referensi Notion.

## Validate & Sync

```powershell
# 1. Validate catalog, course.json, modules, quizzes, labs
node scripts/validate-learn.mjs

# 2. Mirror ke snapshot Ciel sebelum build/deploy Vercel
# (sync catalog.json + courses/ ke D:\PERSONAL PROJECT\ciel\content\ciel-learn-snapshot)
```
