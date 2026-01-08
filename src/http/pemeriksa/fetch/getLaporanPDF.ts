import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export interface LaporanPdf {
	url?: string;
}

export interface GetLaporanPDFArgs {
	params: {
		nsm: string;
	};
}

export type GetLaporanPDF = Response<LaporanPdf>;

export const getLaporanPDF = async ({ params }: GetLaporanPDFArgs) => {
	const result = await apiClientBKBA.get<GetLaporanPDF>(
		`/rencana-pengadaan/${params.nsm}/pdf`
	);
	return result.data.data;
};
