import { RuleConverter } from "../ruleConverter";

export const CAMEL_CASE_LOCAL_FUNCTIONS_NOTICE =
    "naming-convention checks function declarations, whereas camel-case-local-functions checks callsites and exempts PascalCase components used as JSX elements.";

export const convertCamelCaseLocalFunctions: RuleConverter = () => {
    return {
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
    };
};
