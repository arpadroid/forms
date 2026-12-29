import { FieldConfigType } from '../field/field.types.js';
import { FieldOptionConfigType } from './fieldOption/fieldOption.types.js';
import OptionsField from './optionsField.js';

export type OptionsFieldConfigType = FieldConfigType & {
    autoFetchOptions?: boolean;
    fetchOptions?: (query: string, page: number | undefined, field: OptionsField) => Promise<FieldOptionConfigType[]>;
    hasInput?: boolean;
    optionComponent?: string;
    options?: FieldOptionConfigType[];
    optionTemplate?: string;
    defaultOption?: string;
    optionsZone?: string;
    optionsTag?: string;
    optionsClass?: string;
    optionsAttributes?: Record<string, string>;
};

export type OptionsNodeType = HTMLElement & { field?: OptionsField };
