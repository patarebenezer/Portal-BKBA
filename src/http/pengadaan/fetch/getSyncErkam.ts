import { apiClientBKBA } from '@/http/api-client';

import { PengadaanSync } from '@/types/pengadaan/pengadaan-sync';
import { Response } from '@/types/responses/Response';

export type GetSyncErkamResponse = Response<PengadaanSync[]>;

export interface GetSyncErkamArgs {
	params: {
		nsm: string;
	};
}

/**
 * Fetch function for get sync erkam
 * @date 12/08/2022 - 2:17:08 AM
 * @author Noor Qidam
 */
export const getSyncErkam = async ({ params }: GetSyncErkamArgs) => {
	const result = await apiClientBKBA.get<GetSyncErkamResponse>(
		'/pengadaan/sync',
		{
			params: {
				...params,
			},
		}
	);
	return result.data.data;
};
