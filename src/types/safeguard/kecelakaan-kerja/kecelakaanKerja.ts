export interface KecelakaanKerja {
	id?: string;
	kategori: string;
	waktu_kejadian: string;
	kejadian: string;
	is_hari_kerja: string;
	tindak_lanjut: string;
}

export const KecelakaanCategory = [
	{
		name: 'Rendah (tanpa cedera, cedera ringan)',
		value: 'ringan',
	},
	{
		name: 'Sedang (misal patah tulang)',
		value: 'sedang',
	},
	{
		name: 'Berat (meninggal dunia)',
		value: 'berat',
	},
];
