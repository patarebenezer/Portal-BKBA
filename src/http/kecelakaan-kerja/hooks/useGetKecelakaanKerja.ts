import { useQuery } from '@tanstack/react-query';

import { getKecelakaanKerja } from '@/http/kecelakaan-kerja/fetch/getKecelakaanKerja';

import { FilterState } from '@/types/table/filter';

export const useGetKecelakaanKerja = (params: FilterState) => {
	return useQuery(
		['kecelakaan-kerja', params],
		() => getKecelakaanKerja(params),
		{
			keepPreviousData: true,
		}
	);
};
