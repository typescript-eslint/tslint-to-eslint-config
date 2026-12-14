import { describe, expect, test } from "@jest/globals";

import { convertPreferOrOperatorOverTernary } from "../prefer-or-operator-over-ternary";

describe("convertPreferOrOperatorOverTernary", () => {
    test("conversion without arguments", () => {
        const result = convertPreferOrOperatorOverTernary({
            ruleArguments: [],
        });

        expect(result).toEqual({
            plugins: ["eslint-plugin-unicorn"],
            rules: [
                {
                    ruleName: "unicorn/prefer-logical-operator-over-ternary",
                },
            ],
        });
    });
});
