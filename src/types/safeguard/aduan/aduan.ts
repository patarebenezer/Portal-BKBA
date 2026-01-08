export interface Aduan {
	id: string;
	nsm?: string;
	nama_madrasah?: string;
	alamat_madrasah?: string;
	tahun_anggaran?: string;
	nomor_surat?: string;
	nama_kabkota?: string;
	nama_provinsi?: string;
	kepala_madrasah?: string;
	nip_kepala_madrasah?: string;
	nama_petugas?: string;
	pekerjaan_petugas?: string;
	alamat_petugas?: string;
	nomor_hp_petugas?: string;
	nomor_pengaduan?: string;
	tujuan_aduan_id?: string;
	tujuan_aduan_relation?: ListAduan;
	media_aduan_id?: string;
	media_aduan_relation?: ListAduan;
	is_relevan?: string;
	nama_pengadu?: string;
	pekerjaan_pengadu?: string;
	alamat_pengadu?: string;
	nomor_hp_pengadu?: string;
	gender_pengadu?: string;
	judul_aduan?: string;
	deskripsi_aduan?: string;
	lingkup_aduan?: string;
	lampiran_aduan?: string;
	lampiran_aduan_file?: File | Blob | string;
	respon_aduan?: string;
	is_pengadu_menerima?: string;
	note_tidak_relevan?: string;
	tgl_aduan?: string;
	tgl_verifikasi_aduan?: string;
	tgl_verifikasi_penyelesaian?: string;
	tgl_verifikasi_pengembalian?: string;
}

export interface ListAduan {
	kode: string;
	nama: string;
}

export const listKomponenAduan = [
	{ nama: 'Komponen 1', kode: 'Komponen 1' },
	{ nama: 'Komponen 2', kode: 'Komponen 2' },
	{ nama: 'Komponen 3', kode: 'Komponen 3' },
	{ nama: 'Komponen 4', kode: 'Komponen 4' },
];

export const listLampiranAduan = [
	{ nama: 'Foto', kode: 'Foto' },
	{ nama: 'Surat Keterangan', kode: 'Surat Keterangan' },
];

export const undesirableProperties = [
	'nsm',
	'nama_madrasah',
	'alamat_madrasah',
	'kode_kabkota',
	'nama_kabkota',
	'kode_provinsi',
	'nama_provinsi',
	'kode_kecamatan',
	'nama_kecamatan',
	'kode_kelurahan',
	'nama_kelurahan',
	'tahun_anggaran',
	'created_at',
	'updated_at',
	'media_aduan_relation',
	'tujuan_aduan_relation',
];
