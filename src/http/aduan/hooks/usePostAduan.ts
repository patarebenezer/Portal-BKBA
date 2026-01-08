import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { postAduan, PostAduanArgs } from '@/http/aduan/fetch/postAduan';

export const usePostAduan = () => {
	const { errorToast, successToast } = useClientToast();
	const queryClient = useQueryClient();

	return useMutation<string, AxiosError, PostAduanArgs['data']>(
		(data) => {
			return postAduan({
				data,
			});
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Sukses',
					description: 'Tambah aduan berhasil',
				});
				if (data !== undefined) {
					await queryClient.invalidateQueries({
						queryKey: ['aduan'],
					});
				}
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Tambah aduan gagal',
				});
			},
		}
	);
};
