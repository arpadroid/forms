import { FieldConfigType } from '../field/field.types.js';

export type TimeFieldConfigType = FieldConfigType & {
    pickerLabel?: string;
    min?: string;
    max?: string;
};
