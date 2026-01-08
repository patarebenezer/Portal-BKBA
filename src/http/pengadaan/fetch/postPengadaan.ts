import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostPengadaanResponse = Response<string>;

export interface PostPengadaanArgs {
	data: {
		tahun: string;
		nsm: string;
	};
}

export const postPengadaan = async (args: PostPengadaanArgs) => {
	const data = {
		...args.data,
	};

	const response = await apiClientBKBA.post<PostPengadaanResponse>(
		'/pengadaan/submit-review',
		data
	);

	return response.data.data;
};
