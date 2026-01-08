import { useQuery } from '@tanstack/react-query';

import { getKabupatenKota } from '@/http/pemeriksa/fetch/getKabupatenKota';

import { FilterState } from '@/types/table/filter';

export const useKabupatenKota = (params: FilterState) => {
	return useQuery(
		['kabupaten-kota-list', params],
		() => getKabupatenKota(params),
		{
			keepPreviousData: true,
		}
	);
};
