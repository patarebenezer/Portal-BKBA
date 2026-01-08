import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export interface ReportPengadaan {
	url?: string;
}

export type GetReportPengadaan = Response<ReportPengadaan>;

export const getReportPengadaan = async () => {
	const result = await apiClientBKBA.get<GetReportPengadaan>(
		'/rencana-pengadaan/report'
	);
	return result.data.data;
};
