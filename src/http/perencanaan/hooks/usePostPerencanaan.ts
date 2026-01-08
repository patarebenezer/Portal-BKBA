import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	PerencanaanArgs,
	postApiPerencanaan,
} from '@/http/perencanaan/fetch/postApiPerencanaan';

import { perencanaanTypes } from '@/types/perencanaan/perencanaanTypes';

export const usePostPerencanaan = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		perencanaanTypes | undefined,
		AxiosError,
		PerencanaanArgs
	>((args) => postApiPerencanaan({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Dokumentasi perencanaan berhasil disimpan',
			});
			if (data) {
				await queryClient.invalidateQueries({
					queryKey: ['dokumen-perencanaan'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Dokumentasi perencanaan gagal disimpan',
			});
		},
	});
	return { ...mutation };
};
