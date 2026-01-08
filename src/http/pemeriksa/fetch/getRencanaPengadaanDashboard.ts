import { apiClientBKBA } from '@/http/api-client';

import { RencanaPengadaanDashboard } from '@/types/pemeriksa/rencanaPengadaanDashboard';
import { Response } from '@/types/responses/Response';

export type GetRencanaPengadaanDashboardResponse =
	Response<RencanaPengadaanDashboard>;

export const getRencanaPengadaanDashboard = async () => {
	const result = await apiClientBKBA.get<GetRencanaPengadaanDashboardResponse>(
		'/rencana-pengadaan/dashboard'
	);
	return result.data.data;
};
