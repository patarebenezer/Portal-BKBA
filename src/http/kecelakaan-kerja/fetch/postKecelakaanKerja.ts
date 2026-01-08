import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostKecelakaanKerjaResponse = Response<string>;

export interface PostKecelakaanKerjaArgs {
	data: {
		waktu_kejadian: string;
		kategori: string;
		kejadian: string;
		is_hari_kerja: string;
		tindak_lanjut: string;
	};
}

export const postKecelakaanKerja = async (args: PostKecelakaanKerjaArgs) => {
	const data = {
		...args.data,
	};

	const response = await apiClientBKBA.post<PostKecelakaanKerjaResponse>(
		'/kecelakaan-kerja',
		data
	);

	return response.data.data;
};
