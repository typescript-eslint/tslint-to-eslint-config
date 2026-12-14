import { RuleConverter } from "../ruleConverter";

export const convertJsxNoClosingBracketNewline: RuleConverter = () => {
    return {
        plugins: ["eslint-plugin-react"],
        rules: [
            {
                ruleArguments: ["after-props"],
                ruleName: "react/jsx-closing-bracket-location",
            },
        ],
    };
};
