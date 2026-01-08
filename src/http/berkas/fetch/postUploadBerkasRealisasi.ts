import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostUploadBerkasRealisasiResponse = Response<BerkasRealisasi>;

export interface BerkasRealisasi {
	tahun: number;
	nsm: number;
	komponen_id: number;
	name: string;
	file: string;
	files?: File[];
	id: number;
}

export interface PostUploadBerkasRealisasiArgs {
	data: {
		nsm: string;
		komponen_id: number;
		files: File[];
	};
	onUploadProgressCallback: (progress: number) => void;
}

/**
 * Fetch function for post upload multiple berkas realisasi
 * @date 12/09/2022 - 1:30:09 PM
 * @author Noor Qidam
 */
export const PostUploadBerkasRealisasi = async (
	args: PostUploadBerkasRealisasiArgs
) => {
	const formData = new FormData();

	formData.append('komponen_id', args.data.komponen_id?.toString());
	args.data.files.forEach((it) => {
		formData.append('files', it, it.name);
	});
	const result = await apiClientBKBA.post<PostUploadBerkasRealisasiResponse>(
		`/berkas/${args.data.nsm}/realisasi`,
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
