import { useQuery } from '@tanstack/react-query';

import { getKotakAduan } from '@/http/kotak-aduan/fetch/getKotakAduan';

export const useGetKotakAduan = () => {
	return useQuery(['kotak-aduan'], () => getKotakAduan());
};
