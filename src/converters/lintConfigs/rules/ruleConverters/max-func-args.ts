import { RuleConverter } from "../ruleConverter";

export const convertMaxFuncArgs: RuleConverter = ({ ruleArguments }) => {
    let max = 3;
    for (const argument of ruleArguments) {
        if (typeof argument === "number") {
            max = argument;
        }
    }

    return {
        rules: [
            {
                ruleArguments: [{ max }],
                ruleName: "max-params",
            },
        ],
    };
};
