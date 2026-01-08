import Cookies from 'js-cookie';

import { Aduan } from '@/types/safeguard/aduan/aduan';

/**
 * get cookie form data
 * @date 07/06/2023 - 08:44:22
 *
 * @param {string} cookieNames
 * @returns {Aduan}
 */
export const getCookies = (cookieNames: string): Aduan => {
	let cookiesObject = {};
	const value = Cookies.get(cookieNames);
	if (value) {
		cookiesObject = JSON.parse(value ?? '');
	}

	return cookiesObject as Aduan;
};

/**
 * set cookie form data
 * @date 07/06/2023 - 08:44:37
 *
 * @param {string} key
 * @param {unknown} data
 */
export const setCookies = (key: string, data: unknown) => {
	const existingCookie = Cookies.get(key);
	const newValue = JSON.stringify(data);

	if (existingCookie) {
		// Merge the new value with the existing value
		const mergedValue = JSON.stringify({
			...JSON.parse(existingCookie),
			...JSON.parse(newValue),
		});
		Cookies.set(key, mergedValue);
	} else {
		// Set a new cookie with the provided value
		Cookies.set(key, newValue);
	}
};

/**
 * delete cookie form data
 * @date 07/06/2023 - 08:44:49
 *
 * @param {string} cookieKey
 * @param {string[]} objectKeys
 */
export const deleteCookies = (cookieKey: string, objectKeys: string[]) => {
	const existingCookie = Cookies.get(cookieKey);
	if (existingCookie) {
		const parsedCookie: Record<string, unknown> = JSON.parse(existingCookie);
		for (const key of objectKeys) {
			delete parsedCookie[key];
		}
		Cookies.set(cookieKey, JSON.stringify(parsedCookie));
	}
};
