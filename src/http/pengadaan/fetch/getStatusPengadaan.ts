import { apiClientBKBA } from '@/http/api-client';

import { StatusPengadaan } from '@/types/pengadaan/checkStatusPengadaan';
import { Response } from '@/types/responses/Response';

export type GetStatusPengadaanResponse = Response<StatusPengadaan>;

export interface GetStatusPengadaanArgs {
	params: {
		nsm: string;
	};
}

export const getStatusPengadaan = async ({
	params,
}: GetStatusPengadaanArgs) => {
	const result = await apiClientBKBA.get<GetStatusPengadaanResponse>(
		`/pengadaan/${params.nsm}/check`
	);
	return result.data.data;
};
