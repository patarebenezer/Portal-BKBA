import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteFotoBerkasRealisasiResponse = Response<FotoBerkasRealisasi>;

export interface FotoBerkasRealisasi {
	tahun: string;
	nsm: number;
	komponen_id: number;
	name: string;
	content: string;
	file: string;
}

export interface FotoBerkasRealisasiArgs {
	berkas_id: number;
}

export interface DeleteFotoBerkasRealisasiArgs {
	params: FotoBerkasRealisasiArgs;
}

/**
 * Fetch function for delete the foto berkas realisasi
 * @date 12/16/2022 - 2:07:15 PM
 * @author Noor Qidam
 */
export const deleteFotoBerkasRealisasi = async (
	args: DeleteFotoBerkasRealisasiArgs
) => {
	try {
		await apiClientBKBA.delete<DeleteFotoBerkasRealisasiResponse>(
			`/berkas/${args.params.berkas_id}/realisasi`
		);

		return true;
	} catch (error) {
		return false;
	}
};
