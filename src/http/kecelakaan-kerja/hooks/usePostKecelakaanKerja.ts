import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	postKecelakaanKerja,
	PostKecelakaanKerjaArgs,
} from '@/http/kecelakaan-kerja/fetch/postKecelakaanKerja';

export const usePostKecelakaanKerja = () => {
	const { errorToast, successToast } = useClientToast();
	const queryClient = useQueryClient();

	return useMutation<string, AxiosError, PostKecelakaanKerjaArgs['data']>(
		(data) => {
			return postKecelakaanKerja({
				data,
			});
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Sukses',
					description: 'Tambah kecelakaan kerja berhasil',
				});
				if (data !== undefined) {
					await queryClient.invalidateQueries({
						queryKey: ['kecelakaan-kerja'],
					});
				}
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Tambah kecelakaan kerja gagal',
				});
			},
		}
	);
};
