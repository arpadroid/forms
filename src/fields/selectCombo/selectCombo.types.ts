import { FieldOptionConfigType } from '../optionsField/fieldOption/fieldOption.types.js';
import { FieldOption } from '../optionsField/optionsField.js';
import { SelectFieldConfigType } from '../selectField/selectField.types.js';

export type SelectComboConfigType = SelectFieldConfigType & {
    // preprocessInput?: (config: ButtonInterface, selectedOption: FieldOptionInterface) => void;
    // closeOnSelect?: boolean;
    // hasPager?: boolean;
    // onPageChange?: (page: number, event: Event) => void;
    hasSearch?: boolean;
    searchItemContentSelector?: string;
    debounceSearch?: number;
    renderOption?: (option: FieldOptionConfigType) => HTMLElement | string;
    renderValue?: (option?: FieldOption) => HTMLElement | string;
    optionsPosition?: 'top' | 'bottom' | 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'auto';
};
