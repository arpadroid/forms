import { OptionsFieldConfigType } from '../optionsField/optionsField.types.js';

export type CheckboxesFieldConfigType = OptionsFieldConfigType & {
    hasLabelToggle?: boolean;
    binary?: boolean;
    mergeOutput?: boolean;
};
