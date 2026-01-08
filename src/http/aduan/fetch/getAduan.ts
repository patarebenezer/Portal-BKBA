import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { Aduan } from '@/types/safeguard/aduan/aduan';
import { FilterState } from '@/types/table/filter';

export type GetAduan = Response<Aduan[]>;

export const getAduan = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
	};

	const result = await apiClientBKBA.get<GetAduan>('/pengaduan', {
		params,
	});
	return result.data;
};
