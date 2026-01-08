export interface PelaporanKabko {
	id: string;
	nama_kabko: string;
	belum: string;
	proses: string;
	selesai: string;
	progress: string;
}

export const dummyData = [
	{
		id: '1',
		nama_kabko: 'Kota Surabaya',
		belum: '40',
		proses: '42',
		selesai: '76',
		progress: '80%',
	},
	{
		id: '2',
		nama_kabko: 'Kab. Mojokerto',
		belum: '73',
		proses: '42',
		selesai: '78',
		progress: '85%',
	},
];

export const dummyPagination = {
	currentPage: 1,
	itemCount: 1,
	itemsPerPage: 10,
	totalItems: 2,
	totalPages: 1,
};
