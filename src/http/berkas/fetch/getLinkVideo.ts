import { apiClientBKBA } from '@/http/api-client';

import { LinkVideo } from '@/types/berkas/linkVideo';
import { Response } from '@/types/responses/Response';

export type GetLinkVideoResponse = Response<LinkVideo>;

export interface GetLinkVideoArgs {
	params: {
		nsm: string;
	};
}

export const getLinkVideo = async ({ params }: GetLinkVideoArgs) => {
	const result = await apiClientBKBA.get<GetLinkVideoResponse>(
		`/berkas/${params.nsm}/video`
	);
	return result.data.data;
};
