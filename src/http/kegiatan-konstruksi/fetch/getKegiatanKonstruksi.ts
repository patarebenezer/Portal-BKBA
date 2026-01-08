import { apiClientBKBA } from '@/http/api-client';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';
import { Response } from '@/types/responses/Response';

export type GetKegiatanKonstruksiResponse = Response<KegiatanKonstruksi>;

export const getKegiatanKonstruksi = async () => {
	const result = await apiClientBKBA.get<GetKegiatanKonstruksiResponse>(
		'/konstruksi/info-konstruksi'
	);
	return result.data.data;
};
