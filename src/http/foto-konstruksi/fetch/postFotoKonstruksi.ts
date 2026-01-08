import { apiClientBKBA } from '@/http/api-client';

import { FotoKonstruksi } from '@/types/konstruksi/foto/fotoKonstruksi';
import { Response } from '@/types/responses/Response';

export type APIResponse = Response<FotoKonstruksi>;

export interface FotoKonstruksiArgs {
	file?: Blob | File;
	jenis_dokumen?: string;
}

export const postFotoKonstruksi = async (args: FotoKonstruksiArgs) => {
	const formData = new FormData();

	for (const [key, value] of Object.entries(args)) {
		formData.append(key, value);
	}

	const result = await apiClientBKBA.post<APIResponse>(
		'/konstruksi/foto-konstruksi',
		formData
	);

	return result.data.data;
};
