import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PutUserResponse = Response<string>;

export interface PutUserArgs {
	data: {
		id: string;
		name: string;
		email: string;
		password: string;
		kode_role: string;
		phone: string;
		kode_instansi: string;
	};
}

export const putUser = async (args: PutUserArgs) => {
	const { id, ...datas } = args.data;

	const response = await apiClientBKBA.put<PutUserResponse>(
		`/users/${id}`,
		datas
	);

	return response.data.data;
};
