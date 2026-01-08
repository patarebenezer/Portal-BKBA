import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { deleteAduan, DeleteAduanArgs } from '@/http/aduan/fetch/deleteAduan';

export const useDeleteAduan = () => {
	const { errorToast, successToast } = useClientToast();
	const queryClient = useQueryClient();
	return useMutation<string, AxiosError, DeleteAduanArgs['data']>(
		(data) => {
			return deleteAduan(data);
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Sukses',
					description: 'Hapus aduan berhasil',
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
					description: 'Hapus aduan gagal',
				});
			},
		}
	);
};
