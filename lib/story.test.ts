import assert from "node:assert/strict";
import test from "node:test";
import { poseAt, poses } from "./story.ts";

test("poseAt lands on every chapter, eases between them and clamps", () => {
  poses.forEach((pose, i) => assert.deepEqual(poseAt(i), pose));
  assert.equal(poseAt(0.5)[0], (poses[0][0] + poses[1][0]) / 2);
  assert.deepEqual(poseAt(-1), poses[0]);
  assert.deepEqual(poseAt(99), poses.at(-1));
});
