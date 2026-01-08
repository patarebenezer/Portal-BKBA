import { useQuery } from '@tanstack/react-query';

import {
	getPengadaanDetail,
	GetPengadaanDetailArgs,
} from '@/http/pengadaan/fetch/getPengadaanDetail';

/**
 * Custom hook for get pengadaan detail
 * @date 12/08/2022 - 12:05:12 AM
 * @author Noor Qidam
 */
export const usePengadaanDetail = (
	params: GetPengadaanDetailArgs['params']
) => {
	return useQuery(['detail-pengadaan'], () => getPengadaanDetail({ params }), {
		enabled: false,
	});
};
