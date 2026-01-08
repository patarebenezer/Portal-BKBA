import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { PengelolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

export type GetPengelolaanSampahResponse = Response<PengelolaanSampah>;

export const getPengelolaanSampah = async () => {
	const result = await apiClientBKBA.get<GetPengelolaanSampahResponse>(
		'/kelola-sampah-elektronik'
	);
	return result.data.data;
};
