/**
 * @typedef {import('./submitButton.types.js').SubmitButtonConfigType} SubmitButtonConfigType
 * @typedef {import('../../components/form/form.js').default} FormComponent
 */
import { Button } from '@arpadroid/ui';
import { defineCustomElement, mergeObjects } from '@arpadroid/tools';

class SubmitButton extends Button {
    /**
     * Returns the default configuration for the button.
     * @returns {SubmitButtonConfigType}
     */
    getDefaultConfig() {
        this.i18nKey = 'forms.form';
        this.bind('resolveState');
        /** @type {SubmitButtonConfigType} */
        const config = {
            type: 'submit',
            label: this.i18n('lblSubmit'),
            iconInvalid: 'block',
            variant: 'submit'
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    async $initializeNodes() {
        await super.$initializeNodes();
        /** @type {FormComponent | null} */
        this.form = this.closest('arpa-form');
        if (!this.form) {
            console.warn('Form not found for submit button');
        }
        this.form?.on('change', this.resolveState);
        this.resolveState();
        return true;
    }

    async resolveState() {
        const isValid = this.form?._validate();
        const iconInvalid = this.getProp('icon-invalid');
        const icon = this.form?.getProp('submit-icon') || this.getProp('icon');
        if (isValid) {
            this.button?.removeAttribute('data-invalid');
            icon && this.setIcon(icon);
        } else {
            this.button?.setAttribute('data-invalid', '');
            iconInvalid && this.setIcon(iconInvalid);
        }
    }

    /** @param {Event} event */
    onClick(event) {
        event.preventDefault();
        this.form?.submitForm();
        super.onClick(event);
    }
}

defineCustomElement('submit-button', SubmitButton);

export default SubmitButton;
