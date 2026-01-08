export interface IdentifikasiMonitoring {
	id: number;
	nsm: string;
	nama_madrasah: string;
	tahun_anggaran: string;
	tgl_awal: string;
	tgl_akhir: string;
	is_finished: string;
	item_identifikasi: IdentifikasiMonitoringItem[];
}

export interface IdentifikasiMonitoringItem {
	id: string;
	kode_risiko: string;
	kategori: string;
	status_risiko: string;
	hasil_monitoring: string;
	identifikasi_k4_id: number;
	ref_risiko_relation: RisikoRelation;
	item_risiko_k4: ItemRisikoK4[];
	item_mitigasi_k4: ItemMitigasiK4[];
}

export interface RisikoRelation {
	kode: string;
	kategori: string;
	deskripsi: string;
}

export interface ItemRisikoK4 {
	id: string;
	kode_item_risiko: string;
	deskripsi: string;
	additional_info: string;
	item_identifikasi_k4_id: string;
}

export interface ItemMitigasiK4 {
	id: string;
	kode_item_mitigasi: string;
	deskripsi: string;
	additional_info: string;
	item_identifikasi_k4_id: string;
}

export interface ReferensiResiko {
	kode: string;
	kategori: string;
	deskripsi: string;
	item_risiko: ReferensiItem[];
	item_mitigasi: ReferensiItem[];
}

export interface ReferensiItem {
	kode: string;
	deskripsi: string;
	kode_risiko: string;
}

export interface ListResiko {
	additional_info: string;
	kode_item_risiko: string;
}

export interface ListMitigasi {
	additional_info: string;
	kode_item_mitigasi: string;
}

export const listLingkupPekerjaan: ListResiko[] = [
	{
		additional_info: 'Pekerjaan di ketinggian (pemasangan langit-langit, atap)',
		kode_item_risiko:
			'Pekerjaan di ketinggian (pemasangan langit-langit, atap)',
	},
	{
		additional_info: 'Pekerjaan dengan listrik dan panas (las, gerinda)',
		kode_item_risiko: 'Pekerjaan dengan listrik dan panas (las, gerinda)',
	},
	{
		additional_info: 'Pekerjaan dengan alat berat',
		kode_item_risiko: 'Pekerjaan dengan alat berat',
	},
	{
		additional_info:
			'Pekerjaan galian pemasangan pipa saluran air bersih dan pipa pembuangan limbah',
		kode_item_risiko:
			'Pekerjaan galian pemasangan pipa saluran air bersih dan pipa pembuangan limbah',
	},
	{
		additional_info: '',
		kode_item_risiko: 'lainnya',
	},
];

export const listMitigasiLingkupPekerjaan: ListResiko[] = [
	{
		additional_info:
			'Memasang papan keterangan pekerjaan konstruksi, membuat pemisahan area konstruksi',
		kode_item_risiko:
			'Memasang papan keterangan pekerjaan konstruksi, membuat pemisahan area konstruksi',
	},
	{
		additional_info:
			'Menggunakan APD (alat pelindung diri) yang sesuai (khususnya saat bekerja pada ketinggian, bekerja dengan listrik, panas)',
		kode_item_risiko:
			'Menggunakan APD (alat pelindung diri) yang sesuai (khususnya saat bekerja pada ketinggian, bekerja dengan listrik, panas)',
	},
	{
		additional_info:
			'Menjelaskan secara singkat pedoman K4 sebelum memulai pekerjaan kepada seluruh pekerja',
		kode_item_risiko:
			'Menjelaskan secara singkat pedoman K4 sebelum memulai pekerjaan kepada seluruh pekerja',
	},
	{
		additional_info:
			'Tidak membuat sumber air bersih yang diambil dari luar area madrasah',
		kode_item_risiko:
			'Tidak membuat sumber air bersih yang diambil dari luar area madrasah',
	},
	{
		additional_info: 'Mencatat dan Melaporkan terjadinya kecelakaan kerja',
		kode_item_risiko: 'Mencatat dan Melaporkan terjadinya kecelakaan kerja',
	},
	{
		additional_info: '',
		kode_item_risiko: 'lainnya',
	},
];

export const listSumberKebisingan: ListResiko[] = [
	{
		additional_info: 'Rehabilitasi struktur bangunan',
		kode_item_risiko: 'Rehabilitasi struktur bangunan',
	},
	{
		additional_info: 'Pembongkaran struktur bangunan lama',
		kode_item_risiko: 'Pembongkaran struktur bangunan lama',
	},
	{
		additional_info: 'Penggunaan alat berat',
		kode_item_risiko: 'Penggunaan alat berat',
	},
	{
		additional_info: 'Penggunaan kendaraan pengangkut material',
		kode_item_risiko: 'Penggunaan kendaraan pengangkut material',
	},
	{
		additional_info: '',
		kode_item_risiko: 'lainnya',
	},
];

export const listMitigasiKebisingan: ListResiko[] = [
	{
		additional_info:
			'Meminimalkan/ menghindari penggunaan alat berat yang menimbulkan kebisingan, getaran, debu atau pencemaran udara pada jam belajar.',
		kode_item_risiko:
			'Meminimalkan/ menghindari penggunaan alat berat yang menimbulkan kebisingan, getaran, debu atau pencemaran udara pada jam belajar.',
	},

	{
		additional_info:
			'Penyiraman debu di area konstruksi dan/atau memasang penutup tumpukan material untuk mengurangi debu dan pencemaran udara',
		kode_item_risiko:
			'Penyiraman debu di area konstruksi dan/atau memasang penutup tumpukan material untuk mengurangi debu dan pencemaran udara',
	},
	{
		additional_info: '',
		kode_item_risiko: 'lainnya',
	},
];

export const listJenisSampah: ListResiko[] = [
	{
		additional_info: 'Besi, kayu, logam, kaca',
		kode_item_risiko: 'Besi, kayu, logam, kaca',
	},
	{
		additional_info: 'Asbestos (contoh: dari pembongkaran bangunan lama)',
		kode_item_risiko: 'Asbestos (contoh: dari pembongkaran bangunan lama)',
	},
	{
		additional_info: 'Oli bekas (contoh: dari genset kontraktor)',
		kode_item_risiko: 'Oli bekas (contoh: dari genset kontraktor)',
	},
	{
		additional_info: 'Lumpur, tanah',
		kode_item_risiko: 'Lumpur, tanah',
	},
	{
		additional_info: 'Sampah domestik, plastik, kertas',
		kode_item_risiko: 'Sampah domestik, plastik, kertas',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];

export const listMitigasiJenisSampah: ListResiko[] = [
	{
		additional_info: 'Menyediakan tempat pembuangan sampah sementara',
		kode_item_risiko: 'Menyediakan tempat pembuangan sampah sementara',
	},
	{
		additional_info: 'Tidak membakar sampah',
		kode_item_risiko: 'Tidak membakar sampah',
	},
	{
		additional_info:
			'Tidak membuang sampah ke lingkungan sekitar (sungai, gorong-gorong, tanah)',
		kode_item_risiko:
			'Tidak membuang sampah ke lingkungan sekitar (sungai, gorong-gorong, tanah)',
	},
	{
		additional_info:
			'Membuang limbah B3 (asbestos, oli bekas) melalui kerjasama dengan pihak ketiga yang berlisensi /dinas terkait setempat',
		kode_item_risiko:
			'Membuang limbah B3 (asbestos, oli bekas) melalui kerjasama dengan pihak ketiga yang berlisensi /dinas terkait setempat',
	},
	{
		additional_info:
			'Menyimpan bahan kimia (cat, thiner) di tempat yang aman, beratap, dan tidak bocor.',
		kode_item_risiko:
			'Menyimpan bahan kimia (cat, thiner) di tempat yang aman, beratap, dan tidak bocor.',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];

export const listMitigasiCovid: ListResiko[] = [
	{
		additional_info:
			'Mendesiminasikan Protokol Kesehatan Pengendalian Covid-19 kepada seluruh pekerja',
		kode_item_risiko:
			'Mendesiminasikan Protokol Kesehatan Pengendalian Covid-19 kepada seluruh pekerja',
	},
	{
		additional_info: 'Mencatat jumlah pekerja yang terkena COVID',
		kode_item_risiko: 'Mencatat jumlah pekerja yang terkena COVID',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];

export const listMitigasiKecelakaanKerja: ListResiko[] = [
	{
		additional_info:
			'Penggunaan APD secara tepat (terutama pekerja yang bekerja pada ketinggian, bekerja dengan panas dan listrik)',
		kode_item_risiko:
			'Penggunaan APD secara tepat (terutama pekerja yang bekerja pada ketinggian, bekerja dengan panas dan listrik)',
	},
	{
		additional_info:
			'Memberikan penjelasan singkat panduan K4 sebelum memulai pekerjaan',
		kode_item_risiko:
			'Memberikan penjelasan singkat panduan K4 sebelum memulai pekerjaan',
	},
	{
		additional_info: 'Mencatat dan melaporkan terjadinya kecelakaan kerja',
		kode_item_risiko: 'Mencatat dan melaporkan terjadinya kecelakaan kerja',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];

export const listMitigasiKonflikSosial: ListResiko[] = [
	{
		additional_info: 'Mendata tenaga kerja termasuk jika ada penggantian',
		kode_item_risiko: 'Mendata tenaga kerja termasuk jika ada penggantian',
	},

	{
		additional_info:
			'Mendesiminasikan Kode Etik kepada pekerja sebelum pekerjaan dimulai',
		kode_item_risiko:
			'Mendesiminasikan Kode Etik kepada pekerja sebelum pekerjaan dimulai',
	},
	{
		additional_info:
			'Tersedianya kotak aduan dan mencatat serta menyelesaikan aduan',
		kode_item_risiko:
			'Tersedianya kotak aduan dan mencatat serta menyelesaikan aduan',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];

export const listMitigasiKeresahanSosial: ListResiko[] = [
	{
		additional_info:
			'Mencatat aduan dan menyelesaikan pengaduan sesuai mekanisme yang tepat',
		kode_item_risiko:
			'Mencatat aduan dan menyelesaikan pengaduan sesuai mekanisme yang tepat',
	},

	{
		additional_info: 'Melakukan pemantauan penerapan Kode Etik',
		kode_item_risiko: 'Melakukan pemantauan penerapan Kode Etik',
	},
	{
		additional_info:
			'Mengatur waktu dan durasi pekerjaan konstruksi (tidak saat jam istirahat)',
		kode_item_risiko:
			'Mengatur waktu dan durasi pekerjaan konstruksi (tidak saat jam istirahat)',
	},
	{
		additional_info: 'Tersedianya kotak aduan',
		kode_item_risiko: 'Tersedianya kotak aduan',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];

export const listMitigasiKekerasanSosial: ListResiko[] = [
	{
		additional_info:
			'Memberikan briefing kepada para pekerja sebelum pekerjaan dimulai',
		kode_item_risiko:
			'Memberikan briefing kepada para pekerja sebelum pekerjaan dimulai',
	},
	{
		additional_info: 'Memantau penerapan Kode Etik',
		kode_item_risiko: 'Memantau penerapan Kode Etik',
	},
	{
		additional_info: 'Mencatat dan melaporkan kasus/kejadian kekerasan',
		kode_item_risiko: 'Mencatat dan melaporkan kasus/kejadian kekerasan',
	},
	{
		additional_info: 'Lainnya',
		kode_item_risiko: 'Lainnya',
	},
];
