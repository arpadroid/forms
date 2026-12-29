import { FileFieldConfigType } from '../fileField/fileField.types.js';

export type ImageFieldConfigType = FileFieldConfigType & {
    srcSet?: string;
};
