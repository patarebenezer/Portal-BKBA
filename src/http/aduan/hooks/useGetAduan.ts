import { useQuery } from '@tanstack/react-query';

import { getAduan } from '@/http/aduan/fetch/getAduan';

import { FilterState } from '@/types/table/filter';

export const useGetAduan = (params: FilterState) => {
	return useQuery(['aduan', params], () => getAduan(params), {
		keepPreviousData: true,
	});
};
