import { describe, expect, test } from "@jest/globals";

import { convertJsxNoClosingBracketNewline } from "../jsx-no-closing-bracket-newline";

describe("convertJsxNoClosingBracketNewline", () => {
    test("conversion without arguments", () => {
        const result = convertJsxNoClosingBracketNewline({
            ruleArguments: [],
        });

        expect(result).toEqual({
            plugins: ["eslint-plugin-react"],
            rules: [
                {
                    ruleArguments: ["after-props"],
                    ruleName: "react/jsx-closing-bracket-location",
                },
            ],
        });
    });
});
