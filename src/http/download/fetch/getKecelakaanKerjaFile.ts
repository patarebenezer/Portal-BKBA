import { apiClientBKBA } from '@/http/api-client';

export const getKecelakaanKerjaFile = async () => {
	const result = await apiClientBKBA.get(
		`/kecelakaan-kerja/generate-laporan-kecelakaan`,
		{ responseType: 'blob' }
	);

	const data = result.data;
	return new Blob([data], { type: data.type });
};
