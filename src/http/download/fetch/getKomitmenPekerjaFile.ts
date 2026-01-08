import { apiClientBKBA } from '@/http/api-client';

export const getKomitmenPekerjaFile = async () => {
	const result = await apiClientBKBA.get(
		`/surat-tugas-konstruksi/download-komitmen-perorangan`,
		{ responseType: 'blob' }
	);

	const data = result.data;
	return new Blob([data], { type: data.type });
};
