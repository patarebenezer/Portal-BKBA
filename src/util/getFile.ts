/**
 * get filename
 * example = https://storage.googleapis.com/bkba-bucket/bkba-bucket-staging/foto-konstruksi/111233280027/1688004065657-document.pdf
 * the result will be 'document.pdf'
 * @date 29/06/2023 - 09:51:15
 *
 * @param {string} url
 * @returns {*}
 */
export const getFilename = (url?: string) => {
	if (!url || url === undefined) {
		return '';
	}
	const parts = url.split('/');
	const filename = parts.pop();
	const index = filename?.indexOf('-');
	return index !== undefined && index !== -1
		? filename?.substring(index + 1)
		: filename;
};

/**
 * function retrieves file data stored in localStorage and creates a File object based on that data
 * @date 09/06/2023 - 14:23:07
 *
 * @param {string} storageKey
 * @returns {(File | null)}
 */
export const getFileFromLocalStorage = (storageKey: string): File | null => {
	const binaryDataString = localStorage.getItem(storageKey);
	if (binaryDataString) {
		const fileData = JSON.parse(binaryDataString);
		const { name, lastModified, data } = fileData;
		const fileBlob = new Blob([new Uint8Array(data)]);
		return new File([fileBlob], name, {
			lastModified,
			type: fileBlob.type,
		});
	}
	return null;
};

/**
 * Function to converts a file to its base64 representation.
 * @date 05/07/2023 - 07:31:04
 *
 * @param {(Blob | File)} file
 * @returns {Promise<string>}
 */
export const convertFileToBase64 = (file: Blob | File): Promise<string> => {
	return new Promise<string>((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const base64String = reader.result?.toString().split(',')[1];
			if (base64String) {
				resolve(base64String);
			} else {
				reject(new Error('Failed to read file as base64.'));
			}
		};
		reader.onerror = (error) => {
			reject(error);
		};
		reader.readAsDataURL(file);
	});
};

/**
 * Function retrieves data from LocalStorage based on the provided key.
 * @date 06/07/2023 - 15:54:05
 *
 * @param {string} key
 * @returns {*}
 */
export const getDataFromLocalStorage = (key: string) => {
	const storedData = localStorage.getItem(key);
	if (storedData) {
		return JSON.parse(storedData);
	}
	return null;
};

/**
 * Function removes multiple keys from localStorage
 * @date 06/07/2023 - 19:36:27
 *
 * @param {string[]} keys
 */
export const removeLocalStorageItems = (keys: string[]): void => {
	keys.forEach((key: string) => {
		localStorage.removeItem(key);
	});
};
