/**
 * @typedef {import('../../tagField.js').default} TagField
 * @typedef {import('./tagOption.types.js').TagOptionConfigType} TagOptionConfigType
 */
import { defineCustomElement } from '@arpadroid/tools';
import SelectOption from '../../../selectCombo/selectOption/selectOption.js';

class TagOption extends SelectOption {
    /** @type {TagOptionConfigType} */
    _config = this._config;
    /** @type {TagField} */
    field = this.field;
}

defineCustomElement('tag-option', TagOption);

export default TagOption;
