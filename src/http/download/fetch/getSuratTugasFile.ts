import { apiClientBKBA } from '@/http/api-client';

export const getSuratTugasFile = async () => {
	const result = await apiClientBKBA.get(
		`/surat-tugas-konstruksi/download-surat-tugas`,
		{ responseType: 'blob' }
	);

	const data = result.data;
	return new Blob([data], { type: data.type });
};
