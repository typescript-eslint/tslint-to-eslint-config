import { RuleConverter } from "../ruleConverter";

export const convertPreferOrOperatorOverTernary: RuleConverter = () => {
    return {
        plugins: ["eslint-plugin-unicorn"],
        rules: [
            {
                ruleName: "unicorn/prefer-logical-operator-over-ternary",
            },
        ],
    };
};
