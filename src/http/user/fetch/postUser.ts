import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type PostUserResponse = Response<string>;

export interface PostUserArgs {
	data: {
		name: string;
		username?: string;
		email: string;
		password: string;
		kode_role: string;
		phone: string;
		kode_instansi: string;
	};
}

export const postUser = async (args: PostUserArgs) => {
	const data = {
		...args.data,
		username: args.data.email,
	};

	const response = await apiClientBKBA.post<PostUserResponse>('/users', data);

	return response.data.data;
};
