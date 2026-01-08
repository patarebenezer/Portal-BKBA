import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PatchTahunAnggaranResponse = Response<string>;

export interface PatchTahunAnggaranArgs {
	data: {
		id: number;
		tahun?: number;
		nama: string;
	};
}

export const patchTahunAnggaran = async (
	args: PatchTahunAnggaranArgs['data']
) => {
	const data = {
		tahun: args.tahun,
		nama: args.nama,
	};

	const response = await apiClientBKBA.patch<PatchTahunAnggaranResponse>(
		`/tahun/${args.id}`,
		data
	);

	return response.data.data;
};
