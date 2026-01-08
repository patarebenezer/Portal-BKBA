import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { postUser, PostUserArgs } from '@/http/user/fetch/postUser';

export const usePostUser = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PostUserArgs>(
		(data) => {
			return postUser({
				...data,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Tambah pengguna Berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Tambah pengguna gagal',
				});
			},
		}
	);
};
