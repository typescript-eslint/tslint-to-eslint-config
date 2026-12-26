import { RuleConverter } from "../ruleConverter";

type Options = {
    exceptions?: string[];
    max?: number;
    min?: number;
};

export const convertIdLength: RuleConverter = ({ ruleArguments }) => {
    const options: Options = {};
    for (const argument of ruleArguments) {
        if (typeof argument === "number") {
            options.min = argument;
        } else if (Array.isArray(argument)) {
            options.exceptions = argument;
        } else if (argument && typeof argument === "object") {
            if (typeof argument.min === "number") {
                options.min = argument.min;
            }
            if (typeof argument.max === "number") {
                options.max = argument.max;
            }
            if (Array.isArray(argument.exceptions)) {
                options.exceptions = argument.exceptions;
            }
        }
    }

    return {
        rules: [
            {
                ...(Object.keys(options).length > 0 && { ruleArguments: [options] }),
                ruleName: "id-length",
            },
        ],
    };
};
