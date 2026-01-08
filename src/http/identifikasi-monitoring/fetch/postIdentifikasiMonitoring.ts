import { apiClientBKBA } from '@/http/api-client';

import { Response } from '@/types/responses/Response';
import { IdentifikasiMonitoring } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';

export type APIResponse = Response<IdentifikasiMonitoring>;

export interface ItemRisikoK4 {
	kode_item_risiko: string;
	additional_info: string;
}

export interface ItemMitigasiK4 {
	kode_item_mitigasi: string;
	additional_info: string;
}

export interface IdentifikasiMonitoringArgs {
	data: {
		tgl_awal?: string;
		tgl_akhir?: string;
		is_finished?: string;
		kode_risiko: string;
		status_risiko: string;
		item_risiko_k4: ItemRisikoK4[];
		item_mitigasi_k4: ItemMitigasiK4[];
		hasil_monitoring: string;
	};
}

export const postIdentifikasiMonitoring = async (
	args: IdentifikasiMonitoringArgs
) => {
	const data = {
		...args.data,
	};

	const result = await apiClientBKBA.post<APIResponse>(
		'/k4/identifikasi-k4',
		data
	);

	return result.data.data;
};
