# ciel-learn

Structured Dicoding-style curriculum repository for **Ciel Life OS (`/learn`)**.  
Content lives as Markdown, Quiz JSON, and Lab JSON loaded locally, from bundled snapshot, or over GitHub (**0 MB in Neon DB**). Learner notes live inside Ciel's built-in **Saku Catatan Materi** (`life.learning_notes` + `.md` export).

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
    ├── trading-teknikal-dan-risiko/      # Finance 2 (Menengah)
    ├── fde-dasar-field-dan-ai/           # FDE 1 (Dasar)
    └── fde-menengah-eval-dan-production/ # FDE 2 (Menengah)
```

## Playbook Standards (Full Spec in `course-architect` Skill)
- **Fundamental-first & berjenjang:** Ideal 8-13 item per course (3-4 track); pecah jadi 2 course berjenjang (`Dasar` -> `Menengah`) bila topik > 15 item.
- **Bahasa natural & nol em-dash:** Pakai Bahasa Indonesia mentor praktisi yang mengalir. Dilarang memakai em-dash (`\u2014`) di file mana pun (divalidasi otomatis oleh `validate-learn.mjs`).
- **Sumber valid & video di modal:** Setiap artikel menyertakan `sources[]` ber-URL valid (docs resmi, repo, atau filing); `videoUrl` + `timestamps` tampil rapi lewat Modal Referensi.
- **Visual lebar & Lightbox zoom:** Setiap artikel wajib punya minimal 1 ` ```analogi ` (stage lebar + Lightbox zoom, scene SVG akurat), 1 ` ```diagram `, tabel perbandingan bila relevan, & 2 poin **Saku Catatan (.md)** (Zero Notion).
- **Kuis studi kasus & Lab 2-lapis:** Kuis berisi 6-8 soal skenario dengan 4 opsi realistis yang panjangnya seimbang. Lab memiliki `checks[]` deterministik dan rubrik `expectedHints[]` terlipat untuk evaluasi **Ciel AI**.

## Validate & Sync

```powershell
# 1. Validate catalog, course.json, sources, em-dash ban, modules, quizzes, labs
node scripts/validate-learn.mjs

# 2. Mirror ke snapshot Ciel sebelum build/deploy Vercel
# (sync catalog.json + courses/ ke D:\PERSONAL PROJECT\ciel\content\ciel-learn-snapshot)
```
