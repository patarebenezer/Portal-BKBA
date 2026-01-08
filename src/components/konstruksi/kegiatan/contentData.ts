export const listJenisBantaunKonstruksi = [
	{
		name: 'Rehabilitasi Kategori Ringan dan Sedang Untuk Ruang Belajar & Fasilitas Sanitasi',
		value: 'bantuan_konstruksi_1',
	},
	{
		name: 'Rehabilitasi Kategori Berat untuk Ruang Kelas',
		value: 'bantuan_konstruksi_2',
	},
	{
		name: 'Bantuan Afirmasi khusus Cianjur',
		value: 'bantuan_konstruksi_3',
	},
	{
		name: 'Bantuan Pembangunan Sanitasi Sehat',
		value: 'bantuan_konstruksi_4',
	},
];

const jumlahRuang = 'Jumlah Ruang';
const jumlahRuangValue = 'jumlah_ruang';
const jumlahToiletPria = 'Jumlah Ruang Toilet Pria';
const jumlahToiletPriaValue = 'jumlah_toilet_pria';
const jumlahToiletWanita = 'Jumlah Ruang Toilet Wanita';
const jumlahToiletWanitaValue = 'jumlah_toilet_wanita';
const jumlahToiletDifabel = 'Jumlah Ruang Toilet Difabel';
const jumlahToiletDifabelValue = 'jumlah_toilet_difabel';

export const listJenisPerbaikan = [
	{
		name: 'Rehab Kelas',
		kode_rehab_ruang: 'rehab_ruang_1',
		specifications: [
			{
				name: jumlahRuang,
				value: jumlahRuangValue,
			},
		],
	},
	{
		name: 'Rehab Perpustakaan',
		kode_rehab_ruang: 'rehab_ruang_2',
		specifications: [
			{
				name: jumlahRuang,
				value: jumlahRuangValue,
			},
		],
	},
	{
		name: 'Rehab Laboratorium',
		kode_rehab_ruang: 'rehab_ruang_3',
		specifications: [
			{
				name: jumlahRuang,
				value: jumlahRuangValue,
			},
		],
	},
	{
		name: 'Rehab Sanitasi / Toilet',
		kode_rehab_ruang: 'rehab_ruang_4',
		specifications: [
			{
				name: jumlahToiletPria,
				value: jumlahToiletPriaValue,
			},
			{
				name: jumlahToiletWanita,
				value: jumlahToiletWanitaValue,
			},
		],
	},
	{
		name: 'Pembangunan Baru Sanitasi Sehat (Toilet beserta kelengkapannya)',
		kode_rehab_ruang: 'rehab_ruang_5',
		specifications: [
			{
				name: jumlahToiletPria,
				value: jumlahToiletPriaValue,
			},
			{
				name: jumlahToiletWanita,
				value: jumlahToiletWanitaValue,
			},
		],
	},
];

export const listJenisPerbaikanBerat = [
	{
		kode_rehab_ruang: 'rehab_ruang_1',
		name: 'Rehab Kelas',
		specifications: [
			{
				name: jumlahRuang,
				value: jumlahRuangValue,
			},
		],
	},
];

export const listKomponenRehabilitasi = [
	{
		name: 'Perbaikan Struktur (pondasi, kolom, sloof, balok dan ring balok)',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_1',
	},
	{
		name: 'Perbaikan Rangka Atap dan Penutup Atap',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_2',
	},
	{
		name: 'Perbaikan Rangka Plafon dan Plafon',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_3',
	},
	{
		name: 'Perbaikan Dinding',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_4',
	},
	{
		name: 'Perbaikan Kusen, Daun Pintu dan Jendela',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_5',
	},
	{
		name: 'Perbaikan Lantai',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_6',
	},
	{
		name: 'Pekerjaan Pengecatan',
		kode_komponen_rehab_ruang: 'komponen_rehab_ruang_7',
	},
];

export const listKomponenSanitasi = [
	{
		kode_rehab_fasilitas_sanitasi: 'rehab_fasilitas_sanitasi_1',
		name: 'Kran Umum/Hidran Umum',
	},
	{
		kode_rehab_fasilitas_sanitasi: 'rehab_fasilitas_sanitasi_2',
		name: 'Toilet Madrasah',
		specifications: [
			{
				name: jumlahToiletPria,
				value: jumlahToiletPriaValue,
			},
			{
				name: jumlahToiletWanita,
				value: jumlahToiletWanitaValue,
			},
			{
				name: jumlahToiletDifabel,
				value: jumlahToiletDifabelValue,
			},
		],
	},
	{
		kode_rehab_fasilitas_sanitasi: 'rehab_fasilitas_sanitasi_3',
		name: 'Tangki Septik/Resapan',
	},
	{
		kode_rehab_fasilitas_sanitasi: 'rehab_fasilitas_sanitasi_4',
		name: 'Tempat Cuci Tangan Pakai Sabun (CTPS)',
	},
	{
		kode_rehab_fasilitas_sanitasi: 'rehab_fasilitas_sanitasi_5',
		name: 'Instalasi Air Bersih (sumur, pompa air, tangki persediaan air, pipa saluran air bersih)',
	},
	{
		kode_rehab_fasilitas_sanitasi: 'rehab_fasilitas_sanitasi_6',
		name: 'Instalasi Air Kotor/Limbah (Drainase)',
	},
];

export const listDokumenTeknis = [
	{
		name: 'Pengadaan Perabot',
		value: 'dok_perabot',
	},
	{
		name: 'Pengadaan Peralatan Pembelajaran',
		value: 'dok_peralatan_pembelajaran',
	},
	{
		name: 'Pengadaan Buku',
		value: 'dok_pengadaan_buku',
	},
	{
		name: 'Unggah Dokumen Teknis',
		value: 'file_dokumen',
	},
];
