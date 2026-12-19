import { describe, expect, test } from "@jest/globals";

import {
    CAMEL_CASE_LOCAL_FUNCTIONS_NOTICE,
    convertCamelCaseLocalFunctions,
} from "../camel-case-local-functions";

describe("convertCamelCaseLocalFunctions", () => {
    test("conversion without arguments", () => {
        const result = convertCamelCaseLocalFunctions({
            ruleArguments: [],
        });

        expect(result).toEqual({
            rules: [
                {
                    notices: [CAMEL_CASE_LOCAL_FUNCTIONS_NOTICE],
                    ruleArguments: [
                        {
                            selector: "function",
                            format: ["camelCase"],
                        },
                    ],
                    ruleName: "@typescript-eslint/naming-convention",
                },
            ],
        });
    });
});
