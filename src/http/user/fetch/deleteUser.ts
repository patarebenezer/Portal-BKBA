import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';

export type DeleteUserResponse = Response<string>;

export interface DeleteUserArgs {
	data: {
		id: string;
	};
}

export const deleteUser = async (args: DeleteUserArgs['data']) => {
	const response = await apiClientBKBA.delete<DeleteUserResponse>(
		`/users/${args.id}`
	);

	return response.data.data;
};
