export interface PengadaanSync {
	nsm?: string;
	komponen_id?: number;
	nama_komponen?: string;
	berkas_spj?: Berkas[];
	berkas_realisasi?: Berkas[];
	data?: DataKegiatan[];
}

export interface Berkas {
	id: number;
	name: string;
	file: string;
}

export interface DataKegiatan {
	nsm?: string;
	komponen_id?: number;
	nama_kegiatan?: string;
	data?: DetailDataKegiatan[];
}

export interface DetailDataKegiatan {
	id?: number;
	mapping_id?: string;
	nsm?: string;
	komponen_id?: number;
	kegiatan_id?: number;
	nama_komponen_biaya?: string;
	dana_rencana?: string;
	dana_realisasi?: string;
	qty?: number;
	harga_satuan?: string;
	status_id?: number;
	created_at?: string;
	updated_at?: string;
	modified_at?: string;
}
