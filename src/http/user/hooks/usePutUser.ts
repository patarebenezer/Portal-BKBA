import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { putUser, PutUserArgs } from '@/http/user/fetch/putUser';

export const usePutUser = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PutUserArgs>(
		(data) => {
			return putUser({
				...data,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Ubah pengguna Berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Ubah pengguna gagal',
				});
			},
		}
	);
};
