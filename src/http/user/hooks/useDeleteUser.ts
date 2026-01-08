import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { deleteUser, DeleteUserArgs } from '@/http/user/fetch/deleteUser';

export const useDeleteUser = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, DeleteUserArgs['data']>(
		(data) => {
			return deleteUser(data);
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Hapus Pengguna Berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Hapus Pengguna gagal',
				});
			},
		}
	);
};
