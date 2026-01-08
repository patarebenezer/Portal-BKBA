import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteAduanResponse = Response<string>;

export interface DeleteAduanArgs {
	data: {
		id: string;
	};
}

export const deleteAduan = async (args: DeleteAduanArgs['data']) => {
	const response = await apiClientBKBA.delete<DeleteAduanResponse>(
		`/pengaduan/${args.id}`
	);

	return response.data.data;
};
