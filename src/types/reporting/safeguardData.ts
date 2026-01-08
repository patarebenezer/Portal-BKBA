import { Aduan } from '@/types/safeguard/aduan/aduan';
import { BerkasFotoPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';
import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';
import { BerkasFotoKotakAduan } from '@/types/safeguard/kotak-aduan/kotakAduan';
import { PengelolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';
import { PekerjaKonstruksi } from '@/types/safeguard/surat-tugas/suratTugas';

export interface KotakAduanData {
	nama_item: string;
	data: BerkasFotoKotakAduan[];
}
export interface BreifPanduanData {
	nama_item: string;
	data: BerkasFotoPanduan[];
}

export interface IdentifikasiData {
	nama_item: string;
	data: {
		status: string;
	};
}

export interface PengelolaanSampahData {
	nama_item: string;
	data: PengelolaanSampah;
}

export interface KecelekaanKerjaData {
	nama_item: string;
	data: KecelakaanKerja[];
}

export interface SuratTugasData {
	nama_item: string;
	data: PekerjaKonstruksi[];
}

export interface AduanData {
	nama_item: string;
	data: Aduan[];
}
