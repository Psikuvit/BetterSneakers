import assert from "node:assert/strict";
import test from "node:test";
import { cartCount, cartTotal, parseCart, setQty } from "./cart.ts";

test("parseCart keeps valid lines and drops everything else", () => {
  assert.deepEqual(
    parseCart('{"salomon-xt-6:9":2,"gone:9":1,"salomon-xt-6:99":1,"air-jordan-1:8":-1,"air-jordan-1:9":1.5,"air-jordan-1:10":"2","air-jordan-1:11":999}'),
    { "salomon-xt-6:9": 2 },
  );
  for (const bad of [null, "", "null", "nope", "[]", "5"]) assert.deepEqual(parseCart(bad), {});
});

test("setQty adds, caps and removes", () => {
  assert.deepEqual(setQty({}, "salomon-xt-6:9", 1), { "salomon-xt-6:9": 1 });
  assert.deepEqual(setQty({}, "salomon-xt-6:9", 50), { "salomon-xt-6:9": 10 });
  assert.deepEqual(setQty({ "salomon-xt-6:9": 1, "air-jordan-1:8": 1 }, "salomon-xt-6:9", 0), { "air-jordan-1:8": 1 });
});

test("totals", () => {
  const cart = { "salomon-xt-6:9": 2, "air-jordan-1:8": 1 };
  assert.equal(cartCount(cart), 3);
  assert.equal(cartTotal(cart), 580);
});
