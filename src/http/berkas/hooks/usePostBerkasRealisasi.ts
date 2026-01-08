import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useState } from 'react';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	BerkasRealisasi,
	PostUploadBerkasRealisasi,
	PostUploadBerkasRealisasiArgs,
} from '@/http/berkas/fetch/postUploadBerkasRealisasi';

/**
 * Custom hook for uploading multiple berkas realisasi
 * @date 12/15/2022 - 1:40:22 PM
 * @author Noor Qidam
 */
export const usePostUploadBerkasRealisasi = () => {
	const [progress, setProgress] = useState(0);
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		BerkasRealisasi,
		AxiosError,
		Omit<PostUploadBerkasRealisasiArgs, 'onUploadProgressCallback'>
	>(
		(args) => {
			return PostUploadBerkasRealisasi({
				...args,
				onUploadProgressCallback: setProgress,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Gambar tersimpan',
					description: 'gambar berhasil disimpan',
				});
			},
			onError: () => {
				errorToast({
					title: 'Gagal disimpan',
					description: 'Gambar gagal disimpan',
				});
			},
		}
	);
	return { ...mutation, progress };
};
