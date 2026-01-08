export interface PelaporanMadrasah {
	id: string;
	nsm: string;
	nama_madrasah: string;
	jenjang: string;
	status: string;
	status_id: number;
}

export const dummyData = [
	{
		id: '1',
		nsm: '27119283719',
		nama_madrasah: 'MI  Haifudl Quran',
		jenjang: 'MI',
		status: '42',
		status_id: 3,
	},
	{
		id: '2',
		nsm: '891820198920',
		nama_madrasah: 'MAN 1 Mojokerto',
		jenjang: 'MA',
		status: '42',
		status_id: 2,
	},
];

export const dummyPagination = {
	currentPage: 1,
	itemCount: 1,
	itemsPerPage: 10,
	totalItems: 2,
	totalPages: 1,
};
