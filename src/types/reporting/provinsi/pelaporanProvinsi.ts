export interface PelaporanProvinsi {
	id: string;
	nama_provinsi: string;
	belum: string;
	proses: string;
	selesai: string;
	progress: string;
}

export const dummyData = [
	{
		id: '1',
		nama_provinsi: 'Jawa Timur',
		belum: '121',
		proses: '313',
		selesai: '435',
		progress: '90%',
	},
	{
		id: '2',
		nama_provinsi: 'Jawa Barat',
		belum: '837',
		proses: '121',
		selesai: '102',
		progress: '65%',
	},
];

export const dummyPagination = {
	currentPage: 1,
	itemCount: 1,
	itemsPerPage: 10,
	totalItems: 2,
	totalPages: 1,
};
