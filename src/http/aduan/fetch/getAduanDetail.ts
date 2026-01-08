import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { Aduan } from '@/types/safeguard/aduan/aduan';

export type GetAduanDetailResponse = Response<Aduan>;

export interface GetAduanDetailArgs {
	id: string;
}

export const getAduanDetail = async ({ id }: GetAduanDetailArgs) => {
	const result = await apiClientBKBA.get<GetAduanDetailResponse>(
		`/pengaduan/${id}`
	);
	return result.data.data;
};
