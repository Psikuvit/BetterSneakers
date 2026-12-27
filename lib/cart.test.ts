import assert from "node:assert/strict";
import test from "node:test";
import { cartCount, cartTotal, parseCart, setQty } from "./cart.ts";

test("parseCart keeps valid lines and drops everything else", () => {
  assert.deepEqual(
    parseCart('{"beach:9":2,"gone:9":1,"beach:99":1,"street:8":-1,"street:9":1.5,"street:10":"2","street:11":999}'),
    { "beach:9": 2 },
  );
  for (const bad of [null, "", "null", "nope", "[]", "5"]) assert.deepEqual(parseCart(bad), {});
});

test("setQty adds, caps and removes", () => {
  assert.deepEqual(setQty({}, "beach:9", 1), { "beach:9": 1 });
  assert.deepEqual(setQty({}, "beach:9", 50), { "beach:9": 10 });
  assert.deepEqual(setQty({ "beach:9": 1, "street:8": 1 }, "beach:9", 0), { "street:8": 1 });
});

test("totals", () => {
  const cart = { "beach:9": 2, "street:8": 1 };
  assert.equal(cartCount(cart), 3);
  assert.equal(cartTotal(cart), 435);
});
