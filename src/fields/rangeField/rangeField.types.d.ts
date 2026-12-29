import { FieldConfigType } from '../field/field.types.js';

export type RangeFieldConfigType = FieldConfigType & {
    min?: number;
    max?: number;
    step?: number;
    value?: number;
}
