import createQueryString from "./create-query-string.ts";
import parseQSON from "./parse-qson.ts";
import parseQueryString from "./parse-query-string.ts";
import stringifyQSON from "./stringify-qson.ts";
import { IsQSON, Obj, Transform } from "./types.ts";

export default class QSON {
    _options:QSONOptions;

    /**
     * Create qson and query string parser and serializer functions with persistent shared options.
     *
     * Provided methods can be destructured from the instance
     */
    constructor(options:QSONOptions = {}) {
        this._options = options;
    }

    /**
     * Converts a JavaScript value to a Query String Object Notation (QSON) string.
     *
     * @param value A JavaScript value, usually an object or array, to be converted.
     * @throws {TypeError} If a circular reference or a unserializable value is found.
     */
    stringify = (value:any) => {
        return stringifyQSON(value, this._options);
    }

    /**
     * Converts a Query String Object Notation (QSON) string into an object.
     *
     * @param text A valid QSON string.
     * @throws {SyntaxError} If text is not valid JSON.
     */
    parse = (text:string) => {
        return parseQSON(text, this._options);
    }

    /**
     * Converst a JavaScript object to a query string where values are serialized
     * to Query String Object Notation (QSON).
     *
     * Notice: If you want to make a plain QSON string, use
     * stringify() instead.
     *
     * @param query A JavaScript object where values are any QSON (JSON) compatible data.
     * @returns Qeury string without leading '?'.
     * @throws {TypeError} If a circular reference or a unserializable value is found.
     */
    createQueryString = (query:Obj) => {
        return createQueryString(query, this._options);
    }

    /**
     * Converts a Query String with QSON values into an object.
     *
     * @param text A valid Query String with QSON values without leading '?'.
     * @throws {SyntaxError} If text is not valid Query String or values are not valid QSON.
     */
    parseQueryString = (text:string) => {
        return parseQueryString(text, this._options);
    }
}

export interface QSONOptions {
   /**
     * Filter which query keys are parsed as QSON and which as raw string.
     */
    isQSON?:IsQSON;

    /**
     * Sort object keys in canonical order.
     */
    canonical?:boolean;

    /**
     * A function that transforms the results.
     */
    replacer?:Transform|null;

    /**
     * A function that transforms the results.
     */
    reviver?:Transform;

    /**
     * Maximum nesting depth.
     */
    maxDepth?:number;
}
