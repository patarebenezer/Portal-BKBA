import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	FotoKonstruksiArgs,
	postFotoKonstruksi,
} from '@/http/foto-konstruksi/fetch/postFotoKonstruksi';

import { FotoKonstruksi } from '@/types/konstruksi/foto/fotoKonstruksi';

export const usePostFotoKonstruksi = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		FotoKonstruksi | undefined,
		AxiosError,
		FotoKonstruksiArgs
	>((args) => postFotoKonstruksi({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Dokumentasi foto berhasil disimpan',
			});
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['foto-konstruksi'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Dokumentasi foto gagal disimpan',
			});
		},
	});
	return { ...mutation };
};
