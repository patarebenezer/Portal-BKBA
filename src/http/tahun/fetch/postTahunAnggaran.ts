import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostTahunAnggaranResponse = Response<string>;

export interface PostTahunAnggaranArgs {
	data: {
		tahun?: number;
		nama: string;
	};
}

export const postTahunAnggaran = async (args: PostTahunAnggaranArgs) => {
	const data = {
		...args.data,
	};

	const response = await apiClientBKBA.post<PostTahunAnggaranResponse>(
		'/tahun',
		data
	);

	return response.data.data;
};
