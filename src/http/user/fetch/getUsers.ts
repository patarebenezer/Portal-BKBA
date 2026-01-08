import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { FilterState } from '@/types/table/filter';
import { User } from '@/types/user/user';

export type GetUser = Response<User[]>;

export const getUser = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
	};

	const result = await apiClientBKBA.get<GetUser>('/users', {
		params,
	});
	return result.data;
};
