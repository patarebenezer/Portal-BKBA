import { apiClientBKBA } from '@/http/api-client';

import { perencanaanTypes } from '@/types/perencanaan/perencanaanTypes';
import { Response } from '@/types/responses/Response';

export type APIResponse = Response<perencanaanTypes>;

export interface PerencanaanArgs {
	file?: Blob | File;
	jenis_dokumen?: string;
}

export const postApiPerencanaan = async (args: PerencanaanArgs) => {
	const formData = new FormData();

	for (const [key, value] of Object.entries(args)) {
		formData.append(key, value);
	}

	const result = await apiClientBKBA.post<APIResponse>(
		'/konstruksi/dokumen-perencanaan',
		formData
	);

	return result.data.data;
};
