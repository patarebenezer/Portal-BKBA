import { useQuery } from '@tanstack/react-query';

import {
	getStatusPengadaan,
	GetStatusPengadaanArgs,
} from '@/http/pengadaan/fetch/getStatusPengadaan';

export const useStatusPengadaan = (
	params: GetStatusPengadaanArgs['params']
) => {
	return useQuery(['status-pengadaan'], () => getStatusPengadaan({ params }));
};
