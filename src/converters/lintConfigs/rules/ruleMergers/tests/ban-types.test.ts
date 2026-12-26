import { describe, expect, test } from "@jest/globals";

import { mergeBanTypes } from "../ban-types";

describe("mergeBanTypes", () => {
    test("neither types existing", () => {
        const result = mergeBanTypes(undefined, undefined);

        expect(result).toEqual([]);
    });

    test("original type existing", () => {
        const result = mergeBanTypes([{ types: { a: "original" } }], undefined);

        expect(result).toEqual([{ types: { a: "original" } }]);
    });

    test("new type existing", () => {
        const result = mergeBanTypes(undefined, [{ types: { b: "new" } }]);

        expect(result).toEqual([{ types: { b: "new" } }]);
    });

    test("both types existing", () => {
        const result = mergeBanTypes([{ types: { a: "original" } }], [{ types: { b: "new" } }]);

        expect(result).toEqual([{ types: { a: "original", b: "new" } }]);
    });

    test("merges fields for a type present in both configurations", () => {
        const result = mergeBanTypes(
            [{ types: { Number: { fixWith: "number", message: "Use number instead" } } }],
            [{ types: { Number: { message: "Avoid Number" } } }],
        );

        expect(result).toEqual([
            {
                types: {
                    Number: { fixWith: "number", message: "Avoid Number" },
                },
            },
        ]);
    });

    test("preserves existing fields when the new option is null", () => {
        const result = mergeBanTypes(
            [{ types: { Number: { fixWith: "number", message: "Use number instead" } } }],
            [{ types: { Number: null } }],
        );

        expect(result).toEqual([
            {
                types: {
                    Number: { fixWith: "number", message: "Use number instead" },
                },
            },
        ]);
    });

    test("merges a string message with a new object option", () => {
        const result = mergeBanTypes(
            [{ types: { Number: "Use number instead" } }],
            [{ types: { Number: { fixWith: "number" } } }],
        );

        expect(result).toEqual([
            {
                types: {
                    Number: { fixWith: "number", message: "Use number instead" },
                },
            },
        ]);
    });

    test("preserves existing fields when the new option is a string message", () => {
        const result = mergeBanTypes(
            [{ types: { Number: { fixWith: "number", message: "Use number instead" } } }],
            [{ types: { Number: "Avoid Number" } }],
        );

        expect(result).toEqual([
            {
                types: {
                    Number: { fixWith: "number", message: "Avoid Number" },
                },
            },
        ]);
    });
});
