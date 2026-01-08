export interface perencanaanTypes {
	id?: number;
	nsm?: string;
	nama_madrasah?: string;
	jenjang?: string;
	alamat_madrasah?: string;
	kode_kabkota?: string;
	nama_kabkota?: string;
	kode_provinsi?: string;
	nama_provinsi?: string;
	kode_kecamatan?: string;
	nama_kecamatan?: string;
	kode_kelurahan?: string;
	nama_kelurahan?: string;
	tahun_anggaran?: string;
	url_gambar?: string;
	url_rab?: string;
	url_rks?: string;
	url_kurvas_jadwal?: string;
	url_analisa_kerusakan?: string;
	tgl_upload?: string;
	created_at?: string;
	updated_at?: string;
}

export interface FieldItem {
	name: string;
	title: string;
	status: string;
	url_perencanaan?: string | number | undefined;
}
