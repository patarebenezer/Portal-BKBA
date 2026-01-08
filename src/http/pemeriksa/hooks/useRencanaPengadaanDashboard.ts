import { useQuery } from '@tanstack/react-query';

import { getRencanaPengadaanDashboard } from '@/http/pemeriksa/fetch/getRencanaPengadaanDashboard';

export const useRencanaPengadaanDashboard = () => {
	return useQuery(['rencana-pengadaan-dashboard'], () =>
		getRencanaPengadaanDashboard()
	);
};
