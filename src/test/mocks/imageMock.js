export const EmptyImage = new File([''], 'test.jpg', { type: 'image/jpg' });

/**
 * Fetches an image and wraps its blob in a File.
 * @param {string} url - Source image URL.
 * @param {string} [name] - File name used by the form field.
 * @returns {Promise<File>} The fetched image file.
 */
export async function createImageFileFromURL(url, name = 'test.jpg') {
    const response = await fetch(url);
    const data = await response.blob();
    return new File([data], name, { type: 'image/jpeg' });
}
