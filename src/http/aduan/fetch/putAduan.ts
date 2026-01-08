import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PutAduanResponse = Response<string>;
import { Aduan } from '@/types/safeguard/aduan/aduan';

export interface PutAduanArgs {
	data: Aduan;
}

export const putAduan = async (args: PutAduanArgs) => {
	const { id, ...datas } = args.data;
	const formData = new FormData();

	for (const [key, value] of Object.entries(datas as Aduan)) {
		formData.append(key, value);
	}
	const response = await apiClientBKBA.put<PutAduanResponse>(
		`/pengaduan/${id}`,
		formData
	);

	return response.data.data;
};
