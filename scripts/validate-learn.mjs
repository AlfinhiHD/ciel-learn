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

const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
assert(Array.isArray(catalog.courses) && catalog.courses.length > 0, "catalog.json must list courses");

for (const entry of catalog.courses) {
  assert(entry.slug && entry.title, `Invalid course entry: ${JSON.stringify(entry)}`);
  assert(isIsoDate(entry.dueDate), `Course ${entry.slug} missing valid dueDate YYYY-MM-DD`);

  const courseDir = path.join(ROOT, "courses", entry.slug);
  const courseJsonPath = path.join(courseDir, "course.json");
  assert(fs.existsSync(courseJsonPath), `Missing ${courseJsonPath}`);

  const course = JSON.parse(fs.readFileSync(courseJsonPath, "utf8"));
  assert(course.slug === entry.slug, `Slug mismatch in ${courseJsonPath}`);
  assert(Array.isArray(course.tracks) && course.tracks.length > 0, `No tracks in ${entry.slug}`);

  let actualModules = 0;
  for (const track of course.tracks) {
    assert(Array.isArray(track.items), `Track ${track.id} missing items`);
    for (const item of track.items) {
      actualModules += 1;
      assert(item.id && item.title && item.file, `Invalid item in ${entry.slug}: ${JSON.stringify(item)}`);
      const targetFile = path.join(courseDir, item.file);
      assert(fs.existsSync(targetFile), `Missing module file: ${targetFile}`);

      if (item.type === "quiz") {
        const quiz = JSON.parse(fs.readFileSync(targetFile, "utf8"));
        assert(typeof quiz.passingScore === "number", `Quiz ${item.id} missing passingScore`);
        assert(Array.isArray(quiz.questions) && quiz.questions.length > 0, `Quiz ${item.id} has no questions`);
        for (const q of quiz.questions) {
          assert(
            Array.isArray(q.options) && q.correctIndex >= 0 && q.correctIndex < q.options.length,
            `Quiz ${item.id} question ${q.id} has out-of-range correctIndex`
          );
        }
      } else if (item.type === "lab") {
        const lab = JSON.parse(fs.readFileSync(targetFile, "utf8"));
        assert(lab.prompt && lab.starterSql, `Lab ${item.id} missing prompt or starterSql`);
      } else {
        const md = fs.readFileSync(targetFile, "utf8");
        assert(md.trim().length > 40, `Article ${targetFile} is too short`);
        assert(!/notion/i.test(md), `Article ${targetFile} must not reference Notion`);
      }
    }
  }

  assert(
    actualModules === entry.modulesCount,
    `Course ${entry.slug} catalog modulesCount (${entry.modulesCount}) !== actual (${actualModules})`
  );
}

console.log(`Validated ${catalog.courses.length} courses successfully in ${ROOT}`);
