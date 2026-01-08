import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deletePekerja,
	DeletePekerjaArgs,
} from '@/http/surat-tugas/fetch/deletePekerja';

export const useDeletePekerja = () => {
	const queryClient = useQueryClient();
	const { errorToast } = useClientToast();

	const mutation = useMutation<boolean, AxiosError, DeletePekerjaArgs>(
		(args) => {
			return deletePekerja({
				...args,
			});
		},
		{
			onSuccess: async (data) => {
				if (data !== undefined) {
					await queryClient.invalidateQueries({
						queryKey: ['surat-tugas'],
					});
				}
			},
			onError: () => {
				errorToast({
					title: 'Gagal',
					description: 'Gambar gagal dihapus',
				});
			},
		}
	);
	return { ...mutation };
};
