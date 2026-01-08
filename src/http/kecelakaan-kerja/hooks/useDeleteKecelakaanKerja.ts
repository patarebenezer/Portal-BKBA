import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deleteKecelakaanKerja,
	DeleteKecelakaanKerjaArgs,
} from '@/http/kecelakaan-kerja/fetch/deleteKecelakaanKerja';

export const useDeleteKecelakaanKerja = () => {
	const { errorToast, successToast } = useClientToast();
	const queryClient = useQueryClient();
	return useMutation<string, AxiosError, DeleteKecelakaanKerjaArgs['data']>(
		(data) => {
			return deleteKecelakaanKerja(data);
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Sukses',
					description: 'Hapus kecelakaan kerja berhasil',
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
					description: 'Hapus kecelakaan kerja gagal',
				});
			},
		}
	);
};
