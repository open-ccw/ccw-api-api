import { markNotificationV3Read } from "./mark_read";
import { test, testAuthWriteApi, expectKeys } from "src/testUtils";
import assert from "node:assert/strict";

const READ_TOKEN =
  "v1.1795920727451.IZAeIlAZwvr5J8dAHaoHvmaHOEAgwLztTl9fz54HWxM.crGHgl-Irb4HOxqOVljTm61_3Y-sU3ls9MfIdWRjitk";

test("mark notification v3 read by group", async () => {
  await testAuthWriteApi(() => markNotificationV3Read("ALL", READ_TOKEN), {
    validateShape: (res) => {
      expectKeys(res, [
        "retryAfterMs",
        "changedCount",
        "summaryInvalidated",
        "completed",
      ]);
      assert.strictEqual(typeof res.retryAfterMs, "number");
      assert.strictEqual(typeof res.changedCount, "number");
      assert.strictEqual(typeof res.summaryInvalidated, "boolean");
      assert.strictEqual(typeof res.completed, "boolean");
    },
  });
});

test("mark notification v3 read by ids", async () => {
  await testAuthWriteApi(
    () =>
      markNotificationV3Read(
        "CONTENT_INTERACTION",
        READ_TOKEN,
        ["6b0b86afaaa81c57f3bad6a3", "6b0b86ad3168722642d0f6e4"],
        "ALL",
      ),
    {
      validateShape: (res) => {
        expectKeys(res, [
          "retryAfterMs",
          "changedCount",
          "summaryInvalidated",
          "completed",
        ]);
        assert.strictEqual(typeof res.changedCount, "number");
      },
    },
  );
});
