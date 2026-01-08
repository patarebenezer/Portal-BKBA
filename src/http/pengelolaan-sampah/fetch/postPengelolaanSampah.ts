import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { PengelolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

export type APIResponse = Response<PengelolaanSampah>;

export interface ItemPengelolaanSampah {
	kode: string;
	additional_info: string;
}

export interface PengelolaanSampahArgs {
	data: {
		is_kelola_sampah: string;
		jenis_sampah?: ItemPengelolaanSampah[];
		cara_kelola?: ItemPengelolaanSampah[];
	};
}

export const postPengelolaanSampah = async (args: PengelolaanSampahArgs) => {
	const data = {
		...args.data,
	};

	const result = await apiClientBKBA.post<APIResponse>(
		'/kelola-sampah-elektronik',
		data
	);

	return result.data.data;
};
