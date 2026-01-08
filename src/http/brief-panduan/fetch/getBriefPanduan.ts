import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { BriefPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';

export type GetBriefPanduanResponse = Response<BriefPanduan>;

export const getBriefPanduan = async () => {
	const result = await apiClientBKBA.get<GetBriefPanduanResponse>(
		'/k4/briefing-k4'
	);
	return result.data.data;
};
