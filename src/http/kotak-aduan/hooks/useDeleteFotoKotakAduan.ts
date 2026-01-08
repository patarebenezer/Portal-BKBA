import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deleteFotoKotakAduan,
	DeleteFotoKotakAduanArgs,
} from '@/http/kotak-aduan/fetch/deleteFotoKotakAduan';

export const useDeleteFotoKotakAduan = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<boolean, AxiosError, DeleteFotoKotakAduanArgs>(
		(args) => {
			return deleteFotoKotakAduan({
				...args,
			});
		},
		{
			onSuccess: async (data) => {
				successToast({
					title: 'Berhasil',
					description: 'Gambar berhasil dihapus',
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
					description: 'Gambar gagal dihapus',
				});
			},
		}
	);
	return { ...mutation };
};
