import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteTahunAnggaranResponse = Response<string>;

export interface DeleteTahunAnggaranArgs {
	data: {
		tahun: number;
	};
}

export const deleteTahunAnggaran = async (
	args: DeleteTahunAnggaranArgs['data']
) => {
	const response = await apiClientBKBA.delete<DeleteTahunAnggaranResponse>(
		`/tahun/${args.tahun}`
	);

	return response.data.data;
};
