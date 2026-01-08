import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteFotoBriefPanduanResponse = Response<boolean>;

export interface FotoBriefPanduanArgs {
	foto_id: string;
}

export interface DeleteFotoBriefPanduanArgs {
	params: FotoBriefPanduanArgs;
}

export const deleteFotoBriefPanduan = async (
	args: DeleteFotoBriefPanduanArgs
) => {
	try {
		await apiClientBKBA.delete<DeleteFotoBriefPanduanResponse>(
			`/k4/foto-briefing/${args.params.foto_id}`
		);
		return true;
	} catch (error) {
		return false;
	}
};
