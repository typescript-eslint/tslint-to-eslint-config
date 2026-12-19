import { describe, expect, test } from "@jest/globals";

import {
    convertJsxNoBracesForStringAttributes,
    JSX_NO_BRACES_FOR_STRING_ATTRIBUTES_NOTICE,
} from "../jsx-no-braces-for-string-attributes";

describe("convertJsxNoBracesForStringAttributes", () => {
    test("conversion without arguments", () => {
        const result = convertJsxNoBracesForStringAttributes({
            ruleArguments: [],
        });

        expect(result).toEqual({
            plugins: ["eslint-plugin-react"],
            rules: [
                {
                    notices: [JSX_NO_BRACES_FOR_STRING_ATTRIBUTES_NOTICE],
                    ruleArguments: [{ props: "never" }],
                    ruleName: "react/jsx-curly-brace-presence",
                },
            ],
        });
    });
});
