import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { ReferensiPengolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

export type GetReferensiJenisSampahResponse = Response<
	ReferensiPengolaanSampah[]
>;

export const getReferensiJenisSampah = async () => {
	const result = await apiClientBKBA.get<GetReferensiJenisSampahResponse>(
		'/kelola-sampah-elektronik/ref-jenis-sampah'
	);
	return result.data.data;
};
