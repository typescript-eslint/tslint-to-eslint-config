import { RuleConverter } from "../ruleConverter";

export const JSX_NO_BRACES_FOR_STRING_ATTRIBUTES_NOTICE =
    "react/jsx-curly-brace-presence also applies to string literal children by default, which jsx-no-braces-for-string-attributes does not check.";

export const convertJsxNoBracesForStringAttributes: RuleConverter = () => {
    return {
        plugins: ["eslint-plugin-react"],
        rules: [
            {
                notices: [JSX_NO_BRACES_FOR_STRING_ATTRIBUTES_NOTICE],
                ruleArguments: [{ props: "never" }],
                ruleName: "react/jsx-curly-brace-presence",
            },
        ],
    };
};
