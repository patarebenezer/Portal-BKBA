import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { KotakAduan } from '@/types/safeguard/kotak-aduan/kotakAduan';

export type APIResponse = Response<KotakAduan>;

export interface KotakAduanArgs {
	file: (Blob | File)[];
}

export const postKotakAduan = async (args: KotakAduanArgs) => {
	const formData = new FormData();

	args.file.forEach((it) => {
		formData.append('files', it, it.name);
	});

	const result = await apiClientBKBA.post<APIResponse>(
		'/pengaduan/kotak-aduan',
		formData
	);

	return result.data.data;
};
