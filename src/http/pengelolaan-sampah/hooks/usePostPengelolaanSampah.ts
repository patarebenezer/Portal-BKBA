import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	PengelolaanSampahArgs,
	postPengelolaanSampah,
} from '@/http/pengelolaan-sampah/fetch/postPengelolaanSampah';

import { PengelolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

export const usePostPengelolaanSampah = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		PengelolaanSampah | undefined,
		AxiosError,
		PengelolaanSampahArgs
	>((args) => postPengelolaanSampah({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Pengelolaan sampah berhasil disimpan',
			});
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['pengelolaan-sampah'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Pengelolaan sampah gagal disimpan',
			});
		},
	});
	return { ...mutation };
};
