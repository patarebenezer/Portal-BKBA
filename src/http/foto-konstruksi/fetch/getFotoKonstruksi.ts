import { apiClientBKBA } from '@/http/api-client';

import { FotoKonstruksi } from '@/types/konstruksi/foto/fotoKonstruksi';
import { Response } from '@/types/responses/Response';

export type GetFotoKonstruksiResponse = Response<FotoKonstruksi>;

export const getFotoKonstruksi = async () => {
	const result = await apiClientBKBA.get<GetFotoKonstruksiResponse>(
		'/konstruksi/foto-konstruksi'
	);
	return result.data.data;
};
