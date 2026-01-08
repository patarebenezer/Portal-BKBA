import { apiClientBKBA } from '@/http/api-client';

import { KabupatenKota } from '@/types/pemeriksa/kabupatenKota';
import { Response } from '@/types/responses/Response';
import { FilterState } from '@/types/table/filter';

export type GetKabupatenKota = Response<KabupatenKota[]>;

export const getKabupatenKota = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
		search: args.search,
	};

	const result = await apiClientBKBA.get<GetKabupatenKota>('/ref-kabkota', {
		params,
	});
	return result.data.data;
};
