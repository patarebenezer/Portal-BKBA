import { useQuery } from '@tanstack/react-query';

import {
	getAllPengadaan,
	GetAllPengadaanArgs,
} from '@/http/pengadaan/fetch/getAllPengadaan';

/**
 * Fetch function for get all pengadaan
 * @date 12/08/2022 - 10:19:02 AM
 * @author Noor Qidam
 */
export const useAllPengadaan = (params: GetAllPengadaanArgs['params']) => {
	return useQuery(['all-pengadaan', params], () => getAllPengadaan({ params }));
};
