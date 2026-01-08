import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	putKecelakaanKerja,
	PutKecelakaanKerjaArgs,
} from '@/http/kecelakaan-kerja/fetch/putKecelakaanKerja';

export const usePutKecelakaanKerja = () => {
	const { errorToast, successToast } = useClientToast();
	const queryClient = useQueryClient();

	return useMutation<string, AxiosError, PutKecelakaanKerjaArgs['data']>(
		(data) => {
			return putKecelakaanKerja({ data });
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Sukses',
					description: 'Ubah kecelakaan kerja Berhasil',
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
					description: 'Ubah kecelakaan kerja gagal',
				});
			},
		}
	);
};
