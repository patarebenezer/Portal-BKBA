import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';
import { FilterState } from '@/types/table/filter';

export type GetKecelakaanKerja = Response<KecelakaanKerja[]>;

export const getKecelakaanKerja = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
	};

	const result = await apiClientBKBA.get<GetKecelakaanKerja>(
		'/kecelakaan-kerja',
		{
			params,
		}
	);
	return result.data;
};
