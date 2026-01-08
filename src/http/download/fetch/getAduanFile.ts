import { apiClientBKBA } from '@/http/api-client';

export const getAduanFile = async (id: string) => {
	const result = await apiClientBKBA.get(
		`/pengaduan/download-aduan-file/${id}`,
		{ responseType: 'blob' }
	);

	const data = result.data;
	return new Blob([data], { type: data.type });
};
