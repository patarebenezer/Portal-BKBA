import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteKecelakaanKerjaResponse = Response<string>;

export interface DeleteKecelakaanKerjaArgs {
	data: {
		id: string;
	};
}

export const deleteKecelakaanKerja = async (
	args: DeleteKecelakaanKerjaArgs['data']
) => {
	const response = await apiClientBKBA.delete<DeleteKecelakaanKerjaResponse>(
		`/kecelakaan-kerja/${args.id}`
	);

	return response.data.data;
};
