import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { ListAduan } from '@/types/safeguard/aduan/aduan';

export type GetReferensiTujuanAduanResponse = Response<ListAduan[]>;

export const getReferensiTujuanAduan = async () => {
	const result = await apiClientBKBA.get<GetReferensiTujuanAduanResponse>(
		'/pengaduan/ref-tujuan-aduan'
	);
	return result.data.data;
};
