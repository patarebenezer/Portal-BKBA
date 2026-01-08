export interface KotakAduan {
	id: number;
	nsm: string;
	nama_madrasah: string;
	tahun_anggaran: string;
	foto: BerkasFotoKotakAduan[];
}

export interface BerkasFotoKotakAduan {
	id: string;
	kotak_aduan_id: number;
	nama_file: string;
	file_url: string;
}
