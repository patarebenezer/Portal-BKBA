import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeletePekerjaResponse = Response<boolean>;

export interface PekerjaArgs {
	id_pekerja: string;
}

export interface DeletePekerjaArgs {
	params: PekerjaArgs;
}

export const deletePekerja = async (args: DeletePekerjaArgs) => {
	try {
		await apiClientBKBA.delete<DeletePekerjaResponse>(
			`/surat-tugas-konstruksi/pekerja-konstruksi/${args.params.id_pekerja}`
		);
		return true;
	} catch (error) {
		return false;
	}
};
