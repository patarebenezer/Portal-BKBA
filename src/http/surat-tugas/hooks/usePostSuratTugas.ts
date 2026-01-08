import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	postSuratTugas,
	SuratTugasArgs,
} from '@/http/surat-tugas/fetch/postSuratTugas';

import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export const usePostSuratTugas = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		SuratTugas | undefined,
		AxiosError,
		SuratTugasArgs
	>((args) => postSuratTugas({ ...args }), {
		onSuccess: async (data) => {
			successToast({
				title: 'Sukses',
				description: 'Surat tugas berhasil disimpan',
			});
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['surat-tugas'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Surat tugas gagal disimpan',
			});
		},
	});
	return { ...mutation };
};
