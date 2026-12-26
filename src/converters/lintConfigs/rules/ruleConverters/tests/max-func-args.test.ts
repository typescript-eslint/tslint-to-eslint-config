import { describe, expect, test } from "@jest/globals";

import { convertMaxFuncArgs } from "../max-func-args";

describe("convertMaxFuncArgs", () => {
    test.each([
        { ruleArguments: [], max: 3 },
        { ruleArguments: [0], max: 0 },
        { ruleArguments: [2, 5], max: 5 },
    ])("sets max to $max", ({ ruleArguments, max }) => {
        expect(convertMaxFuncArgs({ ruleArguments })).toEqual({
            rules: [{ ruleArguments: [{ max }], ruleName: "max-params" }],
        });
    });
});
