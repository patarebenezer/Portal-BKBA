import { apiClientBKBA } from '@/http/api-client';

export const getIdentifikasiMonitringFile = async () => {
	const result = await apiClientBKBA.get(
		`/k4/identifikasi-k4/download-laporan-identifikasi`,
		{ responseType: 'blob' }
	);

	const data = result.data;
	return new Blob([data], { type: data.type });
};
