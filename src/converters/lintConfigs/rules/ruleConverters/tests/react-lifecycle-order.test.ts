import { describe, expect, test } from "@jest/globals";

import { convertReactLifecycleOrder, REACT_LIFECYCLE_ORDER_NOTICE } from "../react-lifecycle-order";

describe("convertReactLifecycleOrder", () => {
    test("conversion without arguments", () => {
        const result = convertReactLifecycleOrder({
            ruleArguments: [],
        });

        expect(result).toEqual({
            plugins: ["eslint-plugin-react"],
            rules: [
                {
                    ruleName: "react/sort-comp",
                },
            ],
        });
    });

    test("conversion with arguments", () => {
        const result = convertReactLifecycleOrder({
            ruleArguments: ["componentWillMount", "render", "componentWillUnmount"],
        });

        expect(result).toEqual({
            plugins: ["eslint-plugin-react"],
            rules: [
                {
                    notices: [REACT_LIFECYCLE_ORDER_NOTICE],
                    ruleArguments: [
                        {
                            order: ["componentWillMount", "render", "componentWillUnmount"],
                        },
                    ],
                    ruleName: "react/sort-comp",
                },
            ],
        });
    });
});
