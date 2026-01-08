import { useQuery } from '@tanstack/react-query';

import { getReferensiResiko } from '@/http/identifikasi-monitoring/fetch/getReferensiResiko';

export const useGetReferensiResiko = () => {
	return useQuery(['ref-resiko'], () => getReferensiResiko());
};
