import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { Aduan } from '@/types/safeguard/aduan/aduan';
export type PostAduanResponse = Response<string>;

export interface PostAduanArgs {
	data: Aduan;
}

export const postAduan = async (args: PostAduanArgs) => {
	const formData = new FormData();

	for (const [key, value] of Object.entries(args.data)) {
		formData.append(key, value);
	}

	const result = await apiClientBKBA.post<PostAduanResponse>(
		`/pengaduan`,
		formData
	);

	return result.data.data;
};
