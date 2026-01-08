export interface FotoKonstruksi {
	id: number;
	nsm: string;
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
	url_foto_sebelum: string;
	url_foto_sesudah: string;
	created_at: string;
	updated_at: string;
}

export interface FieldItem {
	name: string;
	title: string;
	url_foto?: string;
}
