import { FieldConfigType } from '../field/field.types.js';
import { TagOptionConfigType } from './components/tagOption/tagOption.types.js';

export type TagFieldConfigType = FieldConfigType & {
    tags?: TagOptionConfigType[];
    tagDefaults?: TagOptionConfigType;
    allowTextInput?: boolean;
    allowText?: boolean;
    hasSearch?: boolean;
    debounceSearch?: number;
    optionComponent?: string;
};
