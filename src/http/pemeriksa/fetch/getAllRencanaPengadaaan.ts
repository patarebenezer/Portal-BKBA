import { apiClientBKBA } from '@/http/api-client';

import { AllRencanaPengadaan } from '@/types/pemeriksa/allRencanaPengadaan';
import { Response } from '@/types/responses/Response';
import { FilterState } from '@/types/table/filter';

export type GetAllRencanaPengadaan = Response<AllRencanaPengadaan[]>;

export const getAllRencanaPengadaan = async (args: FilterState) => {
	const params = {
		page: args.page,
		size: args.limit,
		search: args.search,
		tahun: args.tahun,
		status_id: args.status_id,
		jenjang: args?.jenjang?.toString(),
		id_provinsi: args?.prov?.toString(),
		id_daerah: args?.kab?.toString().replaceAll('.', ''),
	};

	const result = await apiClientBKBA.get<GetAllRencanaPengadaan>(
		'/rencana-pengadaan',
		{
			params,
		}
	);
	return result.data;
};
