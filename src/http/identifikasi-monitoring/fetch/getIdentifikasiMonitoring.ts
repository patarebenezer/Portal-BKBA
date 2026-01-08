import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { IdentifikasiMonitoring } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';

export type GetIdentifikasiMonitoringResponse =
	Response<IdentifikasiMonitoring>;

export const getIdentifikasiMonitoring = async () => {
	const result = await apiClientBKBA.get<GetIdentifikasiMonitoringResponse>(
		'/k4/identifikasi-k4'
	);
	return result.data.data;
};
