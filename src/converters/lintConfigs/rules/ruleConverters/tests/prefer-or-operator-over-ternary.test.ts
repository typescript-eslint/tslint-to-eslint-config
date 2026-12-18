import { describe, expect, test } from "@jest/globals";

import {
    PREFER_OR_OPERATOR_NOTICE,
    convertPreferOrOperatorOverTernary,
} from "../prefer-or-operator-over-ternary";

describe("convertPreferOrOperatorOverTernary", () => {
    test("conversion without arguments", () => {
        const result = convertPreferOrOperatorOverTernary({
            ruleArguments: [],
        });

        expect(result).toEqual({
            rules: [
                {
                    notices: [PREFER_OR_OPERATOR_NOTICE],
                    ruleName: "no-unneeded-ternary",
                },
            ],
        });
    });
});
