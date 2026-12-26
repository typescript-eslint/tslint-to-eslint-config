import { describe, expect, test } from "@jest/globals";

import { convertIdLength } from "../id-length";

describe("convertIdLength", () => {
    test("uses the default minimum", () => {
        expect(convertIdLength({ ruleArguments: [] })).toEqual({
            rules: [{ ruleName: "id-length" }],
        });
    });

    test("combines a numeric minimum and an exceptions array", () => {
        expect(convertIdLength({ ruleArguments: [3, ["i", "j"]] })).toEqual({
            rules: [{ ruleArguments: [{ min: 3, exceptions: ["i", "j"] }], ruleName: "id-length" }],
        });
    });

    test("preserves object options and applies overrides in order", () => {
        const options = { exceptions: ["x"], max: 15, min: 1 };
        expect(convertIdLength({ ruleArguments: [2, options] })).toEqual({
            rules: [{ ruleArguments: [options], ruleName: "id-length" }],
        });
    });
});
