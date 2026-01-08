import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { KotakAduan } from '@/types/safeguard/kotak-aduan/kotakAduan';

export type GetKotakAduanResponse = Response<KotakAduan>;

export const getKotakAduan = async () => {
	const result = await apiClientBKBA.get<GetKotakAduanResponse>(
		'/pengaduan/kotak-aduan'
	);
	return result.data.data;
};
