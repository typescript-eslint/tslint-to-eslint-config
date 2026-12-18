import { RuleConverter } from "../ruleConverter";

export const PREFER_OR_OPERATOR_NOTICE =
    "ESLint's no-unneeded-ternary rule also reports unnecessary ternary forms beyond identical conditional and true expressions.";

export const convertPreferOrOperatorOverTernary: RuleConverter = () => {
    return {
        rules: [
            {
                notices: [PREFER_OR_OPERATOR_NOTICE],
                ruleName: "no-unneeded-ternary",
            },
        ],
    };
};
