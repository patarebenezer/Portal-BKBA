import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteFotoBerkasSpjResponse = Response<FotoBerkasSpj>;

export interface FotoBerkasSpj {
	tahun: string;
	nsm: number;
	komponen_id: number;
	name: string;
	content: string;
	file: string;
}

export interface FotoBerkasSpjArgs {
	berkas_id: number;
}

export interface DeleteFotoBerkasSpjArgs {
	params: FotoBerkasSpjArgs;
}

export const deleteFotoBerkasSpj = async (args: DeleteFotoBerkasSpjArgs) => {
	try {
		await apiClientBKBA.delete<DeleteFotoBerkasSpjResponse>(
			`/berkas/${args.params.berkas_id}/spj`
		);

		return true;
	} catch (error) {
		return false;
	}
};
