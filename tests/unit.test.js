import { extractYouTubeVideoId } from "../src/modules/lessons/youtube.js";
import assert from "assert";

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    const result = fn();
    if (result && typeof result.then === "function") {
      return result.then(() => {
        console.log("PASS:", name);
        passed++;
      }).catch((e) => {
        console.log("FAIL:", name, "-", e.message);
        failed++;
      });
    }
    console.log("PASS:", name);
    passed++;
  } catch (e) {
    console.log("FAIL:", name, "-", e.message);
    failed++;
  }
}

async function run() {
  test("youtube watch with www", () => {
    assert.strictEqual(extractYouTubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  });
  test("youtube watch without www", () => {
    assert.strictEqual(extractYouTubeVideoId("https://youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  });
  test("youtu.be short", () => {
    assert.strictEqual(extractYouTubeVideoId("https://youtu.be/dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  });
  test("youtube embed", () => {
    assert.strictEqual(extractYouTubeVideoId("https://www.youtube.com/embed/dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  });
  test("youtube shorts", () => {
    assert.strictEqual(extractYouTubeVideoId("https://www.youtube.com/shorts/dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  });
  test("rejects non-youtube", () => {
    assert.throws(() => extractYouTubeVideoId("https://vimeo.com/12345678901"));
  });
  test("rejects invalid id length", () => {
    assert.throws(() => extractYouTubeVideoId("https://youtube.com/watch?v=short"));
  });

  await test("user email regex", async () => {
    const User = (await import("../src/database/models/user.model.js")).default;
    const re = User.schema.path("email").validators.find((v) => v.type === "regexp").regexp;
    assert.strictEqual(re.test("user@example.com"), true);
    assert.strictEqual(re.test("bad@"), false);
    assert.strictEqual(re.test("user@domain"), false);
  });

  await test("user password regex", async () => {
    const User = (await import("../src/database/models/user.model.js")).default;
    const re = User.schema.path("password").validators.find((v) => v.type === "regexp").regexp;
    assert.strictEqual(re.test("Aa1!aaaa"), true);
    assert.strictEqual(re.test("aaaaaaaa"), false);
    assert.strictEqual(re.test("Aa1aaaaa"), false);
    assert.strictEqual(re.test("Aa1!"), false);
  });

  await test("findPreviousLesson export", async () => {
    const repo = await import("../src/modules/lessons/lesson.repository.js");
    assert.strictEqual(typeof repo.findPreviousLesson, "function");
  });

  // small delay for async tests
  await new Promise((r) => setTimeout(r, 200));
  console.log(`\nResults: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

run();
