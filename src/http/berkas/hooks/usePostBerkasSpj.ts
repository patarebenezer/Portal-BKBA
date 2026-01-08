import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useState } from 'react';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	BerkasSpj,
	PostUploadBerkasSpj,
	PostUploadBerkasSpjArgs,
} from '@/http/berkas/fetch/postUploadBerkasSpj';

/**
 * Custom hook for uploading berkas spj
 * @date 12/15/2022 - 1:41:56 PM
 * @author Noor Qidam
 */
export const usePostUploadBerkasSpj = () => {
	const [progress, setProgress] = useState(0);
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<
		BerkasSpj,
		AxiosError,
		Omit<PostUploadBerkasSpjArgs, 'onUploadProgressCallback'>
	>(
		(args) => {
			return PostUploadBerkasSpj({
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
