import { useQuery } from '@tanstack/react-query';

import {
	getLaporanPDF,
	GetLaporanPDFArgs,
} from '@/http/pemeriksa/fetch/getLaporanPDF';

export const useLaporanPdf = (params: GetLaporanPDFArgs['params']) => {
	return useQuery(['laporan-pdf'], () => getLaporanPDF({ params }));
};
