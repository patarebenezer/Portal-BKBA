import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deleteFotoBerkasRealisasi,
	DeleteFotoBerkasRealisasiArgs,
} from '@/http/berkas/fetch/deleteFotoBerkasRealisasi';

/**
 * Custom hook for delete foto berkas realisasi
 * @date 12/16/2022 - 2:30:14 PM
 * @author Noor Qidam
 */
export const useDeleteFotoBerkasRealisasi = () => {
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		boolean,
		AxiosError,
		DeleteFotoBerkasRealisasiArgs
	>(
		(args) => {
			return deleteFotoBerkasRealisasi({
				...args,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Foto Realisasi Terhapus',
					description: 'Foto Realisasi berhasil dihapus',
				});
			},
			onError: () => {
				errorToast({
					title: 'Foto Tidak Terhapus',
					description: 'Foto gagal untuk dihapus',
				});
			},
		}
	);
	return { ...mutation };
};
