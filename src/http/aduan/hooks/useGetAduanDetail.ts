import { useQuery } from '@tanstack/react-query';

import {
	getAduanDetail,
	GetAduanDetailArgs,
} from '@/http/aduan/fetch/getAduanDetail';

export const useGetAduanDetail = (params: GetAduanDetailArgs) => {
	return useQuery(['aduan-detail'], () => getAduanDetail(params), {
		enabled: !!params.id,
	});
};
