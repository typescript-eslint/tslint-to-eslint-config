import { RuleMerger } from "../ruleMerger";

const isOptionObject = (option: unknown): option is Record<string, unknown> =>
    typeof option === "object" && option !== null && !Array.isArray(option);

const mergeTypeOption = (existingOption: unknown, newOption: unknown) => {
    if (isOptionObject(existingOption)) {
        if (isOptionObject(newOption)) {
            return { ...existingOption, ...newOption };
        }
        if (typeof newOption === "string") {
            return { ...existingOption, message: newOption };
        }
        if (newOption === null || newOption === true) {
            return existingOption;
        }
        return newOption;
    }

    if (typeof existingOption === "string" && isOptionObject(newOption)) {
        return { message: existingOption, ...newOption };
    }

    return newOption;
};

export const mergeBanTypes: RuleMerger = (existingOptions, newOptions) => {
    if (existingOptions === undefined && newOptions === undefined) {
        return [];
    }

    const existingTypes: Record<string, unknown> = existingOptions?.[0]?.types ?? {};
    const newTypes: Record<string, unknown> = newOptions?.[0]?.types ?? {};
    const types = { ...existingTypes };

    for (const [type, newOption] of Object.entries(newTypes)) {
        types[type] = mergeTypeOption(types[type], newOption);
    }

    // This is mentioned in Architecture/Linters.md as an ESLint rule with a merger
    return [{ types }];
};
