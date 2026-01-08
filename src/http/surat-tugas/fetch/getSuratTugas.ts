import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export type GetSuratTugasResponse = Response<SuratTugas>;

export const getSuratTugas = async () => {
	const result = await apiClientBKBA.get<GetSuratTugasResponse>(
		'/surat-tugas-konstruksi'
	);
	return result.data.data;
};
