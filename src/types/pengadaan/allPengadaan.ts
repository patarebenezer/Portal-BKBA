export interface Pengadaan {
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
	nama_kegiatan?: string;
	data?: DetailDataKomponen[];
}

export interface DetailDataKomponen {
	id?: number;
	mapping_id?: string;
	tahun?: string;
	nsm?: string;
	nama_madrasah?: string;
	jenjang?: string;
	nama_prov?: string;
	nama_kab?: string;
	jenis_bantuan?: string;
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
