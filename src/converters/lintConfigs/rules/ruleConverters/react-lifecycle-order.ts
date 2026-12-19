import { RuleConverter } from "../ruleConverter";

export const REACT_LIFECYCLE_ORDER_NOTICE =
    "react/sort-comp places methods not listed in the order after the last listed method.";

export const convertReactLifecycleOrder: RuleConverter = (tslintRule) => {
    return {
        plugins: ["eslint-plugin-react"],
        rules: [
            {
                ...(tslintRule.ruleArguments.length !== 0 && {
                    notices: [REACT_LIFECYCLE_ORDER_NOTICE],
                    ruleArguments: [
                        {
                            order: tslintRule.ruleArguments,
                        },
                    ],
                }),
                ruleName: "react/sort-comp",
            },
        ],
    };
};
