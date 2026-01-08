import { useQuery } from '@tanstack/react-query';

import { getIdentifikasiMonitoring } from '@/http/identifikasi-monitoring/fetch/getIdentifikasiMonitoring';

export const useGetIdentifikasiMonitoring = () => {
	return useQuery(['identifikasi-monitoring'], () =>
		getIdentifikasiMonitoring()
	);
};
