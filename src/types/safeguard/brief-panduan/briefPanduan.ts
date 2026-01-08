export interface BriefPanduan {
	id: number;
	nsm: string;
	nama_madrasah: string;
	tahun_anggaran: string;
	tgl_pelaksanaan: string;
	foto: BerkasFotoPanduan[];
}

export interface BerkasFotoPanduan {
	id: string;
	briefing_k4_id: number;
	nama_file: string;
	file_url: string;
}
