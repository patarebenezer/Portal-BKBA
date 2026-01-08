export interface PengelolaanSampah {
	id?: number;
	nsm?: string;
	nama_madrasah?: string;
	tahun_anggaran?: string;
	is_kelola_sampah?: string;
	jenis_sampah?: ListPengolaanSampah[];
	jenis_sampah_lainnya?: string;
	cara_kelola?: ListPengolaanSampah[];
	cara_kelola_lainnya?: string;
}

export interface ListPengolaanSampah {
	id?: string;
	kode?: string;
	deskripsi?: string;
	additional_info?: string;
	kelola_sampah_madrasah_id?: number;
}

export interface ReferensiPengolaanSampah {
	kode: string;
	deskripsi: string;
	urutan: number;
}
