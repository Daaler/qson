import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { stringifyQSON, parseQSON, createQueryString } from "../src/index.ts";
import { obj1, qson1, notCanonical1 } from "./test-values.js";

describe("Smoke test", () => {
    test("stringify", () => {
        const result = stringifyQSON(obj1);

        assert.strictEqual(result, qson1);
    });

    test("stringify - non canonical", () => {
        const result = stringifyQSON(obj1, { canonical: false });

        assert.strictEqual(result, notCanonical1);
    });

    test("parse", () => {
        const obj = parseQSON(qson1);

        assert.deepStrictEqual(obj, obj1);
    });

    test("Usage with URL class", () => {
        const afterURL1 = new URL(`/?q=${qson1}`, "http://localhost").search;
        const qs2 = createQueryString({ q: obj1 });
        const afterURL2 = new URL(`/?${qs2}`, "http://localhost").search;

        assert.strictEqual(afterURL1, `?q=${qson1}`);
        assert.strictEqual(afterURL2, `?q=${qson1}`);
    });
});
