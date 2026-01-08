import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	KotakAduanArgs,
	postKotakAduan,
} from '@/http/kotak-aduan/fetch/postKotakAduan';

import { KotakAduan } from '@/types/safeguard/kotak-aduan/kotakAduan';

export const usePostKotakAduan = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		KotakAduan | undefined,
		AxiosError,
		KotakAduanArgs
	>((args) => postKotakAduan({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Gambar berhasil disimpan',
			});
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['kotak-aduan'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Gambar gagal disimpan',
			});
		},
	});
	return { ...mutation };
};
