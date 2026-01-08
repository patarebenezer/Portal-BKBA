import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteFotoKotakAduanResponse = Response<boolean>;

export interface FotoKotakAduanArgs {
	foto_id: string;
}

export interface DeleteFotoKotakAduanArgs {
	params: FotoKotakAduanArgs;
}

export const deleteFotoKotakAduan = async (args: DeleteFotoKotakAduanArgs) => {
	try {
		await apiClientBKBA.delete<DeleteFotoKotakAduanResponse>(
			`/pengaduan/foto-kotak-aduan/${args.params.foto_id}`
		);
		return true;
	} catch (error) {
		return false;
	}
};
