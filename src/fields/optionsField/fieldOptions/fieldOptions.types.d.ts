import { ListConfigType } from '@arpadroid/lists';
import FieldOption from '../fieldOption/fieldOption.js';

export type FieldOptionsConfigType = ListConfigType & {
    itemComponent: typeof FieldOption;
};
