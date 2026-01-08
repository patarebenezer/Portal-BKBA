import { apiClientBKBA } from '@/http/api-client';

import { User } from '@/types/auth/user';
import { Response } from '@/types/responses/Response';

export type PostLoginResponse = Response<PostLoginData>;

export interface PostLoginData {
	expiresIn: number;
	accessToken: string;
	user: User;
}

export interface LoginArgs {
	data: {
		username: string;
		password: string;
	};
}

export const postLogin = async (args: LoginArgs) => {
	// eslint-disable-next-line react-hooks/rules-of-hooks
	const data = {
		...args.data,
	};

	const response = await apiClientBKBA.post<PostLoginResponse>(
		'/auth/login',
		data
	);

	return response.data.data;
};
