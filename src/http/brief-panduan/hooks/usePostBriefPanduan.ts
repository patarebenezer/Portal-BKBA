import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	BriefPanduanArgs,
	postBriefPanduan,
} from '@/http/brief-panduan/fetch/postBriefPanduan';

import { BriefPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';

export const usePostBriefPanduan = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		BriefPanduan | undefined,
		AxiosError,
		BriefPanduanArgs
	>((args) => postBriefPanduan({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Gambar berhasil disimpan',
			});
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['brief-panduan'],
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
