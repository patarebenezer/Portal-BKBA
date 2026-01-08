import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { ReferensiResiko } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';

export type GetReferensiResikoResponse = Response<ReferensiResiko[]>;

export const getReferensiResiko = async () => {
	const result = await apiClientBKBA.get<GetReferensiResikoResponse>(
		'/k4/ref-risiko'
	);
	return result.data.data;
};
