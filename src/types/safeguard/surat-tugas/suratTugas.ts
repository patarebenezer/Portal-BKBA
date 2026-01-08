export interface SuratTugas {
	id: number;
	nsm: string;
	nama_madrasah: string;
	tahun_anggaran: string;
	nomor_surat: string;
	nama_kabkota: string;
	nama_provinsi: string;
	tgl_awal: string;
	tgl_akhir: string;
	kepala_madrasah: string;
	nip_kepala_madrasah: string;
	setuju_komitmen: boolean;
	pekerja_konstruksi: PekerjaKonstruksi[];
}

export interface PekerjaKonstruksi {
	id: string;
	nama: string;
	alamat: string;
	no_hp: string;
}
