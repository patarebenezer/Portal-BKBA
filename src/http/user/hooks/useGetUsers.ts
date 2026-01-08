import { useQuery } from '@tanstack/react-query';

import { getUser } from '@/http/user/fetch/getUsers';

import { FilterState } from '@/types/table/filter';

export const useGetUsers = (params: FilterState) => {
	return useQuery(['users', params], () => getUser(params), {
		keepPreviousData: true,
	});
};
