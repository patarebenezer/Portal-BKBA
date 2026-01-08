import { apiClientBKBA } from '@/http/api-client';

import { AllMadrasahCianjur } from '@/types/konsultan/allMadrasahCianjur';
import { Response } from '@/types/responses/Response';
import { FilterState } from '@/types/table/filter';

export type GetAllMadrasahCianjur = Response<AllMadrasahCianjur[]>;

export const getAllMadrasahCianjur = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
		searchByKonsultan: args.searchByKonsultan,
		searchByMadrasah: args.searchByMadrasah,
		searchByNsm: args.searchByNsm,
	};

	const result = await apiClientBKBA.get<GetAllMadrasahCianjur>(
		'/konsultan-supervisi',
		{
			params,
		}
	);
	return result.data;
};
