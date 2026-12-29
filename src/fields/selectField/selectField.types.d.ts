import { FieldOptionConfigType } from '../checkboxesField/checkboxOption/checkboxOption.js';
import { OptionsFieldConfigType } from '../optionsField/optionsField.types.js';
import SelectField from './selectField.js';

export type SelectFieldConfigType = OptionsFieldConfigType & {
    onSelect?: (option: FieldOptionConfigType, field: SelectField) => unknown;
}
