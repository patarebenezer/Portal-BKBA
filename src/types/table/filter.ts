export interface FilterState {
	limit: number;
	page: number;
	search?: string;
	searchByKonsultan?: string;
	searchByMadrasah?: string;
	searchByNsm?: string;
	status_id?: string;
	tahun?: string;
	jenjang?: (string | number)[];
	prov?: (string | number)[];
	kab?: (string | number)[];
}
