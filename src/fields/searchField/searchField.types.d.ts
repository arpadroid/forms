import { FieldConfigType } from '../field/field.types.js';

export type SearchFieldConfigType = FieldConfigType & {
    onSubmit?: (value?: string, event?: Event) => void;
};
