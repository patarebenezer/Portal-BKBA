import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deleteFotoBriefPanduan,
	DeleteFotoBriefPanduanArgs,
} from '@/http/brief-panduan/fetch/deleteFotoBriefPanduan';

export const useDeleteFotoBriefPanduan = () => {
	const queryClient = useQueryClient();
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<boolean, AxiosError, DeleteFotoBriefPanduanArgs>(
		(args) => {
			return deleteFotoBriefPanduan({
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
						queryKey: ['brief-panduan'],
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
