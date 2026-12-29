import { FieldConfigType } from '../field/field.types.js';

export type PasswordFieldConfigType = FieldConfigType & {
    confirm?: boolean;
    confirmField?: PasswordFieldConfigType;
    mode?: 'login' | 'register';
    isConfirm?: boolean;
    lblShowPassword?: string;
    hasVisibilityButton?: boolean;
    lblConfirmPassword?: string;
};
