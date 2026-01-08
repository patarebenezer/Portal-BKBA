import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PatchTahunAnggaranDefaultResponse = Response<string>;

export interface PatchTahunAnggaranDefaultArgs {
	data: {
		id: number;
		isActive: boolean;
	};
}

export const patchTahunAnggaranDefault = async (
	args: PatchTahunAnggaranDefaultArgs['data']
) => {
	const data = {
		is_active: args.isActive,
	};

	const response = await apiClientBKBA.patch<PatchTahunAnggaranDefaultResponse>(
		`/tahun/${args.id}/default`,
		data
	);

	return response.data.data;
};
