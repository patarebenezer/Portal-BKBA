import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { TahunAnggaran } from '@/types/tahun/tahunAnggaran';

export type GetTahunAnggaran = Response<TahunAnggaran[]>;

export const getTahunAnggaran = async () => {
	const result = await apiClientBKBA.get<GetTahunAnggaran>('/tahun');
	return result.data.data;
};
