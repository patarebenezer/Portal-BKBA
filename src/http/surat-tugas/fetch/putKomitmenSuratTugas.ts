import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PutKomitmenSuratTugasResponse = Response<string>;

export interface PutKomitmenSuratTugasArgs {
	data: {
		setuju_komitmen: boolean;
	};
}

export const putKomitmenSuratTugas = async (
	args: PutKomitmenSuratTugasArgs
) => {
	const data = args.data;

	const response = await apiClientBKBA.put<PutKomitmenSuratTugasResponse>(
		`surat-tugas-konstruksi/setuju-komitmen-k4`,
		data
	);

	return response.data.data;
};
