import { apiClientBKBA } from '@/http/api-client';

import { Pengadaan } from '@/types/pengadaan/detailPangadaan';
import { Response } from '@/types/responses/Response';

export type GetPengadaanDetailResponse = Response<Pengadaan>;

export interface GetPengadaanDetailArgs {
	params: {
		nsm: string;
		komponen_id: number;
	};
}

/**
 * Fetch function for get pengadaan detail
 * @date 12/08/2022 - 12:03:27 AM
 * @author Noor Qidam
 */
export const getPengadaanDetail = async ({
	params,
}: GetPengadaanDetailArgs) => {
	const result = await apiClientBKBA.get<GetPengadaanDetailResponse>(
		'/pengadaan/detail',
		{
			params: {
				...params,
			},
		}
	);
	return result.data.data;
};
