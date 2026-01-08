import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export type APIResponse = Response<SuratTugas>;

export interface PekerjaKonstruksi {
	id?: string;
	nama: string;
	alamat: string;
	no_hp: string;
}

export interface SuratTugasArgs {
	data: {
		nomor_surat: string;
		tgl_awal: string;
		tgl_akhir: string;
		pekerja: PekerjaKonstruksi[];
	};
}

export const postSuratTugas = async (args: SuratTugasArgs) => {
	const data = {
		...args.data,
	};

	const response = await apiClientBKBA.post<APIResponse>(
		'/surat-tugas-konstruksi',
		data
	);

	return response.data.data;
};
