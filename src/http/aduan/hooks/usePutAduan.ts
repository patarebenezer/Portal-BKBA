import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { putAduan, PutAduanArgs } from '@/http/aduan/fetch/putAduan';

export const usePutAduan = () => {
	const { errorToast, successToast } = useClientToast();
	const queryClient = useQueryClient();

	return useMutation<string, AxiosError, PutAduanArgs['data']>(
		(data) => {
			return putAduan({ data });
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Sukses',
					description: 'Ubah aduan berhasil',
				});
				if (data !== undefined) {
					await queryClient.invalidateQueries({
						queryKey: ['aduan'],
					});
					await queryClient.invalidateQueries({
						queryKey: ['aduan-detail'],
					});
				}
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Ubah aduan gagal',
				});
			},
		}
	);
};
