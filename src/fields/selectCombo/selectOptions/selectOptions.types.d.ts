import SelectOption from '../selectOption/selectOption.js';
import { FieldOptionsConfigType } from '../../optionsField/fieldOptions/fieldOptions.types.js';

export type SelectOptionsConfigType = FieldOptionsConfigType & {
    itemComponent: typeof SelectOption;
};
