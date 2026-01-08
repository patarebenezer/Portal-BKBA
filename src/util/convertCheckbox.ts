import {
	ItemMitigasiK4,
	ItemRisikoK4,
} from '@/http/identifikasi-monitoring/fetch/postIdentifikasiMonitoring';
import { ItemPengelolaanSampah } from '@/http/pengelolaan-sampah/fetch/postPengelolaanSampah';

import { ReferensiItem } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';
import { ReferensiPengolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

/**
 * Function filters the listValue array based on the values present in the filterValue array - pengelolaan sampa page
 * @date 15/06/2023 - 15:07:52
 *
 * @param {(string[] | undefined)} filterValue
 * @param {?ReferensiPengolaanSampah[]} [listValue]
 * @param {?string} [lainnyaValue]
 * @param {?string} [lainnyaKey]
 * @returns {ItemPengelolaanSampah[]}
 */
export const convertCheckbox = (
	filterValue: string[] | undefined,
	listValue?: ReferensiPengolaanSampah[],
	lainnyaValue?: string,
	lainnyaKey?: string
): ItemPengelolaanSampah[] => {
	return (listValue ?? [])
		.filter((obj) => filterValue?.includes(obj.kode))
		.map(({ deskripsi, kode }) => ({
			kode: kode,
			additional_info:
				kode === lainnyaKey && lainnyaValue ? lainnyaValue : deskripsi,
		}));
};

/**
 * Function filters the listValue array based on the values present in the filterValue array - dampak page
 * @date 13/06/2023 - 08:55:28
 *
 * @param {(string[] | undefined)} filterValue
 * @param {?ReferensiItem[]} [listValue]
 * @param {?string} [lainnyaValue]
 * @returns {ItemRisikoK4[]}
 */
export const convertCheckboxResiko = (
	filterValue: string[] | undefined,
	listValue?: ReferensiItem[],
	lainnyaValue?: string,
	lainnyaKey?: string
): ItemRisikoK4[] => {
	return (listValue ?? [])
		.filter((obj) => filterValue?.includes(obj.kode))
		.map(({ deskripsi, kode }) => ({
			kode_item_risiko: kode,
			additional_info:
				kode === lainnyaKey && lainnyaValue ? lainnyaValue : deskripsi,
		}));
};

/**
 * Function filters the listValue array based on the values present in the filterValue array - dampak page
 * @date 13/06/2023 - 08:55:28
 *
 * @param {(string[] | undefined)} filterValue
 * @param {?ReferensiItem[]} [listValue]
 * @param {?string} [lainnyaValue]
 * @returns {ItemRisikoK4[]}
 */
export const convertCheckboxMitigasi = (
	filterValue: string[] | undefined,
	listValue?: ReferensiItem[],
	lainnyaValue?: string,
	lainnyaKey?: string
): ItemMitigasiK4[] => {
	return (listValue ?? [])
		.filter((obj) => filterValue?.includes(obj.kode))
		.map(({ deskripsi, kode }) => ({
			kode_item_mitigasi: kode,
			additional_info:
				kode === lainnyaKey && lainnyaValue ? lainnyaValue : deskripsi,
		}));
};
