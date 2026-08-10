import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { createQueryString } from "../src/index.ts";

describe("Create query string", () => {
    test("empty", () => {
        const result = createQueryString({});

        assert.strictEqual(result, "");
    });

    test("Complex example where resulting query string should be canonical", () => {
        const result = createQueryString({ email: "a@example.com", a: { $$slice: [1, 2], eh: true, "": "äö string" } });

        assert.strictEqual(result, "a=(:$%C3%A4%C3%B6%20string$,$$slice:@(1,2),eh:true)&email=$a@example.com$");
    });

    test("Complex example with canoncial = false", () => {
        const result = createQueryString(
            { email: "a@example.com", a: { $$slice: [1, 2], eh: true, "": "äö string" } },
            { canonical: false },
        );

        assert.strictEqual(result, "email=$a@example.com$&a=($$slice:@(1,2),eh:true,:$%C3%A4%C3%B6%20string$)");
    });

    test("'isQSON' predicate default: always true", () => {
        const result = createQueryString({ a: "a", b: "b" });

        assert.strictEqual(result, "a=$a$&b=$b$");
    });

    test("'isQSON' predicate: always true", () => {
        const result = createQueryString({ a: "a", b: "b" }, { isQSON: (key) => true });

        assert.strictEqual(result, "a=$a$&b=$b$");
    });

    test("'isQSON' predicate: always false", () => {
        const result = createQueryString({ a: "a", b: "b" }, { isQSON: (key) => false });

        assert.strictEqual(result, "a=a&b=b");
    });

    test("'isQSON' predicate", () => {
        const result = createQueryString({ a: "a", b: "b" }, { isQSON: (key) => key === "a" });

        assert.strictEqual(result, "a=$a$&b=b");
    });
});
