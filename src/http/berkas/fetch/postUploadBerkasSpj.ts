import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostUploadBerkasSpjResponse = Response<BerkasSpj>;

export interface BerkasSpj {
	tahun: number;
	nsm: number;
	komponen_id: number;
	name: string;
	file: string;
	files?: File[];
	id: number;
}

export interface PostUploadBerkasSpjArgs {
	data: {
		nsm: string;
		komponen_id: number;
		files: File[];
	};
	onUploadProgressCallback: (progress: number) => void;
}

/**
 * Fetch function for post upload berkas spj
 * @date 12/15/2022 - 1:25:12 PM
 * @author Noor Qidam
 */
export const PostUploadBerkasSpj = async (args: PostUploadBerkasSpjArgs) => {
	const formData = new FormData();
	formData.append('komponen_id', args.data.komponen_id?.toString());
	args.data.files.forEach((it) => {
		formData.append('files', it, it.name);
	});

	const result = await apiClientBKBA.post<PostUploadBerkasSpjResponse>(
		`/berkas/${args.data.nsm}/spj`,
		formData,
		{
			onUploadProgress: (ev) =>
				args.onUploadProgressCallback(
					Math.round((ev.loaded * 100) / (ev.total ?? 0))
				),
		}
	);
	return result.data.data;
};
