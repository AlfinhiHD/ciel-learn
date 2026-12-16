import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const catalogPath = path.join(ROOT, "catalog.json");

function assert(cond, msg) {
  if (!cond) {
    throw new Error(msg);
  }
}

function isIsoDate(val) {
  return typeof val === "string" && /^\d{4}-\d{2}-\d{2}$/.test(val);
}

function assertNoEmDash(raw, label) {
  assert(!/\u2014/.test(raw), `${label} must not contain em-dash (—)`);
}

const catalogRaw = fs.readFileSync(catalogPath, "utf8");
assertNoEmDash(catalogRaw, "catalog.json");
const catalog = JSON.parse(catalogRaw);
assert(Array.isArray(catalog.courses) && catalog.courses.length > 0, "catalog.json must list courses");

for (const entry of catalog.courses) {
  assert(entry.slug && entry.title, `Invalid course entry: ${JSON.stringify(entry)}`);
  assert(isIsoDate(entry.dueDate), `Course ${entry.slug} missing valid dueDate YYYY-MM-DD`);

  const courseDir = path.join(ROOT, "courses", entry.slug);
  const courseJsonPath = path.join(courseDir, "course.json");
  assert(fs.existsSync(courseJsonPath), `Missing ${courseJsonPath}`);

  const courseRaw = fs.readFileSync(courseJsonPath, "utf8");
  assertNoEmDash(courseRaw, `${entry.slug}/course.json`);
  const course = JSON.parse(courseRaw);
  assert(course.slug === entry.slug, `Slug mismatch in ${courseJsonPath}`);
  assert(Array.isArray(course.tracks) && course.tracks.length > 0, `No tracks in ${entry.slug}`);

  let actualModules = 0;
  for (const track of course.tracks) {
    assert(Array.isArray(track.items), `Track ${track.id} missing items`);
    for (const item of track.items) {
      actualModules += 1;
      assert(item.id && item.title && item.file, `Invalid item in ${entry.slug}: ${JSON.stringify(item)}`);

      if (item.sources !== undefined) {
        assert(Array.isArray(item.sources), `Item ${entry.slug}/${item.id} sources must be an array`);
        for (const src of item.sources) {
          assert(
            src && typeof src.title === "string" && src.title.trim().length > 0 && typeof src.url === "string" && /^https?:\/\//i.test(src.url),
            `Invalid source in ${entry.slug}/${item.id}: ${JSON.stringify(src)}`
          );
        }
      }

      const targetFile = path.join(courseDir, item.file);
      assert(fs.existsSync(targetFile), `Missing module file: ${targetFile}`);
      const raw = fs.readFileSync(targetFile, "utf8");
      assertNoEmDash(raw, `${entry.slug}/${item.file}`);

      if (item.type === "quiz") {
        const quiz = JSON.parse(raw);
        assert(typeof quiz.passingScore === "number", `Quiz ${item.id} missing passingScore`);
        assert(Array.isArray(quiz.questions) && quiz.questions.length > 0, `Quiz ${item.id} has no questions`);
        for (const q of quiz.questions) {
          assert(
            Array.isArray(q.options) && q.correctIndex >= 0 && q.correctIndex < q.options.length,
            `Quiz ${item.id} question ${q.id} has out-of-range correctIndex`
          );
        }
      } else if (item.type === "lab") {
        const lab = JSON.parse(raw);
        assert(lab.prompt && lab.starterSql, `Lab ${item.id} missing prompt or starterSql`);
        if (lab.checks !== undefined) {
          assert(Array.isArray(lab.checks), `Lab ${item.id} checks must be an array`);
          for (const chk of lab.checks) {
            assert(chk && typeof chk.label === "string" && chk.label.trim().length > 0, `Lab ${item.id} check missing label`);
            if (chk.mustMatch) new RegExp(chk.mustMatch, "is");
            if (chk.mustNotMatch) new RegExp(chk.mustNotMatch, "is");
          }
        }
      } else {
        assert(raw.trim().length > 40, `Article ${targetFile} is too short`);
        assert(!/notion/i.test(raw), `Article ${targetFile} must not reference Notion`);
      }
    }
  }

  assert(
    actualModules === entry.modulesCount,
    `Course ${entry.slug} catalog modulesCount (${entry.modulesCount}) !== actual (${actualModules})`
  );
}

console.log(`Validated ${catalog.courses.length} courses successfully in ${ROOT}`);
