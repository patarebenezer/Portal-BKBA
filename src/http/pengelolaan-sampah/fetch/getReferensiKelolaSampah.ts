import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { ReferensiPengolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

export type GetReferensiKelolaSampahResponse = Response<
	ReferensiPengolaanSampah[]
>;

export const getReferensiKelolaSampah = async () => {
	const result = await apiClientBKBA.get<GetReferensiKelolaSampahResponse>(
		'/kelola-sampah-elektronik/ref-kelola-sampah'
	);
	return result.data.data;
};
