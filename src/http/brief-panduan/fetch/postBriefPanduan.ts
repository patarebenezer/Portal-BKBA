import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { BriefPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';

export type APIResponse = Response<BriefPanduan>;

export interface BriefPanduanArgs {
	files: (Blob | File)[];
	tgl_pelaksanaan: string;
}

export const postBriefPanduan = async (args: BriefPanduanArgs) => {
	const formData = new FormData();
	formData.append('tgl_pelaksanaan', args.tgl_pelaksanaan);
	args.files?.forEach((it) => {
		formData.append('files', it, it.name);
	});

	const result = await apiClientBKBA.post<APIResponse>(
		'/k4/foto-briefing',
		formData
	);

	return result.data.data;
};
