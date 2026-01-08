import { useQuery } from '@tanstack/react-query';

import { getAllRencanaPengadaan } from '@/http/pemeriksa/fetch/getAllRencanaPengadaaan';

import { FilterState } from '@/types/table/filter';

export const useAllRencanaPengadaan = (params: FilterState) => {
	return useQuery(
		['all-rencana-pengadaan', params],
		() => getAllRencanaPengadaan(params),
		{
			keepPreviousData: true,
		}
	);
};
