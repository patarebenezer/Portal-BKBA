import { apiClientBKBA } from '@/http/api-client';

import { Pengadaan } from '@/types/pengadaan/allPengadaan';
import { Response } from '@/types/responses/Response';

export type GetAllPengadaanResponse = Response<Pengadaan[]>;

export interface GetAllPengadaanArgs {
	params: {
		nsm: string;
	};
}

/**
 * Fetch function for get all pengadaan
 * @date 12/08/2022 - 09:48:03 AM
 * @author Noor Qidam
 */
export const getAllPengadaan = async ({ params }: GetAllPengadaanArgs) => {
	const result = await apiClientBKBA.get<GetAllPengadaanResponse>(
		'/pengadaan',
		{
			params: {
				...params,
			},
		}
	);
	return result.data.data;
};
