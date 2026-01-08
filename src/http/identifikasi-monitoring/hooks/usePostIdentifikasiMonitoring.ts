import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	IdentifikasiMonitoringArgs,
	postIdentifikasiMonitoring,
} from '@/http/identifikasi-monitoring/fetch/postIdentifikasiMonitoring';

import { IdentifikasiMonitoring } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';

export const usePostIdentifikasiMonitoring = () => {
	const queryClient = useQueryClient();
	const { errorToast } = useClientToast();

	const mutation = useMutation<
		IdentifikasiMonitoring | undefined,
		AxiosError,
		IdentifikasiMonitoringArgs
	>((args) => postIdentifikasiMonitoring({ ...args }), {
		onSuccess: async (data) => {
			if (data !== undefined) {
				await queryClient.invalidateQueries({
					queryKey: ['identifikasi-monitoring'],
				});
			}
		},
		onError: () => {
			errorToast({
				title: 'Gagal',
				description: 'Identifikasi monitoring gagal disimpan',
			});
		},
	});

	return {
		...mutation,
	};
};
