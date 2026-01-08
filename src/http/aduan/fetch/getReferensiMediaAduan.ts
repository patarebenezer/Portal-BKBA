import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { ListAduan } from '@/types/safeguard/aduan/aduan';

export type GetReferensiMediaAduanResponse = Response<ListAduan[]>;

export const getReferensiMediaAduan = async () => {
	const result = await apiClientBKBA.get<GetReferensiMediaAduanResponse>(
		'/pengaduan/ref-media-aduan'
	);
	return result.data.data;
};
