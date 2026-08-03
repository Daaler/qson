import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { QSON } from "../src/index.ts";
import { obj1, qson1, notCanonical1 } from "./test-values.js";

const qson = new QSON();
const qsonNotCanonical = new QSON({ canonical: false });

describe("QSON class smoke test", () => {
    test("stringify", () => {
        const result = qson.stringify(obj1);

        assert.strictEqual(result, qson1);
    });

    test("stringify - non canonical", () => {
        const result = qsonNotCanonical.stringify(obj1, { canonical: false });

        assert.strictEqual(result, notCanonical1);
    });

    test("parse", () => {
        const obj = qson.parse(qson1);

        assert.deepStrictEqual(obj, obj1);
    });
});
