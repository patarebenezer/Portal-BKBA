import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	KegiatanKonstruksiArgs,
	postKegiatanKonstruksi,
} from '@/http/kegiatan-konstruksi/fetch/postKegiatanKonstruksi';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export const usePostKegiatanKonstruksi = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		KegiatanKonstruksi | undefined,
		AxiosError,
		KegiatanKonstruksiArgs
	>((args) => postKegiatanKonstruksi({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Informasi kegiatan konstruksi berhasil disimpan',
			});
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['kegiatan-konstruksi'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Informasi kegiatan konstruksi gagal disimpan',
			});
		},
	});
	return { ...mutation };
};
