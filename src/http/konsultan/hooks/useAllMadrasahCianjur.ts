import { useQuery } from '@tanstack/react-query';

import { getAllMadrasahCianjur } from '@/http/konsultan/fetch/getAllMadrasahCianjur';

import { FilterState } from '@/types/table/filter';

export const useAllMadrasahCianjur = (params: FilterState) => {
	return useQuery(
		['all-madrasah-cianjur', params],
		() => getAllMadrasahCianjur(params),
		{
			keepPreviousData: true,
		}
	);
};
