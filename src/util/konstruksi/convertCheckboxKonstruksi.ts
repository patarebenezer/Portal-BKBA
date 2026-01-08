import {
	KomponenRehabRuang,
	KomponenRehabRuangField,
	RehabFasilitasSanitasi,
	RehabFasilitasSanitasiField,
	RehabRuang,
	RehabRuangField,
} from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

/**
 * Get rehab sanitasi values from the specified property code in the given data array
 * @date 08/07/2023 - 14:20:49
 *
 * @param {RehabFasilitasSanitasiField[]} listData
 * @param {RehabFasilitasSanitasi[]} kegiatanItem
 * @returns {*}
 */
export const getRehabSanitasiValues = (
	listData: RehabFasilitasSanitasiField[],
	kegiatanItem: RehabFasilitasSanitasi[]
) => {
	return listData.map((data) => {
		const foundData = kegiatanItem?.find(
			(value) =>
				value.kode_rehab_fasilitas_sanitasi ===
				data.kode_rehab_fasilitas_sanitasi
		);
		return foundData
			? { ...foundData }
			: {
					kode_rehab_fasilitas_sanitasi: '',
					jumlah_toilet_pria: 1,
					jumlah_toilet_wanita: 1,
					jumlah_toilet_difabel: 1,
			  };
	});
};

/**
 * Get rehab ruang values from the specified property code in the given data array
 * @date 08/07/2023 - 14:20:31
 *
 * @param {RehabRuangField[]} listData
 * @param {RehabRuang[]} kegiatanItem
 * @returns {*}
 */
export const getRehanRuangValues = (
	listData: RehabRuangField[],
	kegiatanItem: RehabRuang[]
) => {
	return listData.map((data) => {
		const foundData = kegiatanItem?.find(
			(value) => value.kode_rehab_ruang === data.kode_rehab_ruang
		);
		return foundData
			? { ...foundData }
			: {
					kode_rehab_ruang: '',
					jumlah_ruang: 1,
					jumlah_toilet_pria: 1,
					jumlah_toilet_wanita: 1,
			  };
	});
};

/**
 * Get komponen rehab values from the specified property code in the given data array
 * @date 08/07/2023 - 14:37:39
 *
 * @param {KomponenRehabRuangField[]} listData
 * @param {KomponenRehabRuang[]} kegiatanItem
 * @returns {*}
 */
export const getKomponenRehabValues = (
	listData: KomponenRehabRuangField[],
	kegiatanItem: KomponenRehabRuang[]
) => {
	return listData.map((data) => {
		const foundData = kegiatanItem?.find(
			(value) =>
				value.kode_komponen_rehab_ruang === data.kode_komponen_rehab_ruang
		);
		return foundData ? { ...foundData } : { kode_komponen_rehab_ruang: '' };
	});
};
