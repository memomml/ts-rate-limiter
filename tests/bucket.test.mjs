import test from "node:test";
import assert from "node:assert/strict";
import { TokenBucket } from "../dist/index.js";

test("TokenBucket allows up to capacity and refills over time", () => {
  let fakeNow = 1000;
  const bucket = new TokenBucket(2, 1, () => fakeNow);

  assert.equal(bucket.allow(), true);
  assert.equal(bucket.allow(), true);
  assert.equal(bucket.allow(), false);

  fakeNow += 1500; // +1.5 tokens
  assert.equal(bucket.allow(), true);
  assert.equal(bucket.allow(), false);
});
