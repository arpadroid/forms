import { FieldConfigType } from '../field/field.types.js';

export type TextAreaConfigType = FieldConfigType & {
    hasRichText?: boolean;
    rows?: number;
};
