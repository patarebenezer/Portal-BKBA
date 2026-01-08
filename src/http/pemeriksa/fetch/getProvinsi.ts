import { apiClientBKBA } from '@/http/api-client';

import { Provinsi } from '@/types/pemeriksa/provinsi';
import { Response } from '@/types/responses/Response';
import { FilterState } from '@/types/table/filter';

export type GetProvinsi = Response<Provinsi[]>;

export const getProvinsi = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
	};

	const result = await apiClientBKBA.get<GetProvinsi>('/ref-provinsi', {
		params,
	});
	return result.data.data;
};
