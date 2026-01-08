import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PutKecelakaanKerjaResponse = Response<string>;

export interface PutKecelakaanKerjaArgs {
	data: {
		id?: string;
		waktu_kejadian: string;
		kategori: string;
		kejadian: string;
		is_hari_kerja: string;
		tindak_lanjut: string;
	};
}

export const putKecelakaanKerja = async (args: PutKecelakaanKerjaArgs) => {
	const { id, ...datas } = args.data;

	const response = await apiClientBKBA.put<PutKecelakaanKerjaResponse>(
		`/kecelakaan-kerja/${id}`,
		datas
	);

	return response.data.data;
};
