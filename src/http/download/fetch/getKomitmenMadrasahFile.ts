import { apiClientBKBA } from '@/http/api-client';

export const getKomitmenMadrasahFile = async () => {
	const result = await apiClientBKBA.get(
		`/surat-tugas-konstruksi/downlod-komitmen-madrasah`,
		{ responseType: 'blob' }
	);

	const data = result.data;
	return new Blob([data], { type: data.type });
};
