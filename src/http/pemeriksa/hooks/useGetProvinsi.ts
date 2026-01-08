import { useQuery } from '@tanstack/react-query';

import { getProvinsi } from '@/http/pemeriksa/fetch/getProvinsi';

import { FilterState } from '@/types/table/filter';

export const useProvinsi = (params: FilterState) => {
	return useQuery(['provinsi-list', params], () => getProvinsi(params), {
		keepPreviousData: true,
	});
};
