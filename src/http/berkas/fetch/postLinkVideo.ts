import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostVideoResponse = Response<string>;

export interface PostVideoArgs {
	data: {
		nsm?: string;
		link?: string;
	};
}

export const postVideo = async (args: PostVideoArgs) => {
	const data = {
		link: args.data.link,
	};
	const response = await apiClientBKBA.post<PostVideoResponse>(
		`/berkas/${args.data.nsm}/video`,
		data
	);

	return response.data.data;
};
