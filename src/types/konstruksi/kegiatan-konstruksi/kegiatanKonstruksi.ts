export interface RehabRuang {
	id?: string;
	kode_rehab_ruang?: string;
	deskripsi?: string;
	jumlah_ruang?: number;
	jumlah_toilet_pria?: number;
	jumlah_toilet_wanita?: number;
	bantuan_konstruksi_madrasah_id?: number;
}

export interface KomponenRehabRuang {
	id?: string;
	kode_komponen_rehab_ruang?: string;
	deskripsi?: string;
	bantuan_konstruksi_madrasah_id?: number;
}

export interface RehabFasilitasSanitasi {
	id?: string;
	kode_rehab_fasilitas_sanitasi?: string;
	deskripsi?: string;
	jumlah_toilet_pria?: number;
	jumlah_toilet_wanita?: number;
	jumlah_toilet_difabel?: number;
	bantuan_konstruksi_madrasah_id?: number;
}

export interface PengalihanBantuan {
	id?: string;
	dok_perabot?: string;
	dok_peralatan_pembelajaran?: string;
	dok_pengadaan_buku?: string;
	file_dokumen?: string;
	url_dokumen?: string;
	bantuan_konstruksi_madrasah_id?: number;
}

export interface KegiatanKonstruksi {
	id: number;
	nsm: number;
	nama_madrasah: string;
	jenjang: string;
	alamat_madrasah: string;
	kode_kabkota: string;
	nama_kabkota: string;
	kode_provinsi: string;
	nama_provinsi: string;
	kode_kecamatan: string;
	nama_kecamatan: string;
	kode_kelurahan: string;
	nama_kelurahan: string;
	tahun_anggaran: string;
	kode_bantuan_konstruksi: string;
	url_pks: string;
	is_finished: string;
	rehab_ruang: RehabRuang[];
	komponen_rehab_ruang: KomponenRehabRuang[];
	rehab_fasilitas_sanitasi: RehabFasilitasSanitasi[];
	pengalihan_bantuan_bkba_cianjur: PengalihanBantuan;
}

export interface SpecificationsField {
	name: string;
	value: string;
}

export interface RehabFasilitasSanitasiField {
	kode_rehab_fasilitas_sanitasi: string;
	name: string;
	specifications?: SpecificationsField[];
}

export interface RehabRuangField {
	kode_rehab_ruang: string;
	name: string;
	specifications?: SpecificationsField[];
}

export interface KomponenRehabRuangField {
	name: string;
	kode_komponen_rehab_ruang: string;
}
