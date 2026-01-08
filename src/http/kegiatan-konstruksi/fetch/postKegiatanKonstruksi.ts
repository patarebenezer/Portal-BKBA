import { apiClientBKBA } from '@/http/api-client';

import {
	KegiatanKonstruksi,
	KomponenRehabRuang,
	PengalihanBantuan,
	RehabFasilitasSanitasi,
	RehabRuang,
} from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';
import { Response } from '@/types/responses/Response';

export type APIResponse = Response<KegiatanKonstruksi>;

export interface KegiatanKonstruksiArgs {
	kode_bantuan_konstruksi?: string;
	file_pks?: string;
	is_finished?: string;
	rehab_ruang?: RehabRuang[];
	komponen_rehab_ruang?: KomponenRehabRuang[];
	rehab_fasilitas_sanitasi?: RehabFasilitasSanitasi[];
	pengalihan_bantuan_bkba_cianjur?: PengalihanBantuan;
}

export const postKegiatanKonstruksi = async (args: KegiatanKonstruksiArgs) => {
	const result = await apiClientBKBA.post<APIResponse>(
		'/konstruksi/info-konstruksi',
		args
	);

	return result.data.data;
};
