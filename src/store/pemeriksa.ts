import { atom } from 'jotai';

import { FilterState } from '@/types/table/filter';

interface SelectedProvinsiProps {
	code: string;
	name: string;
}

const initialFilterPemeriksa = atom<FilterState>({
	page: 1,
	limit: 10,
	search: '',
	status_id: '',
	tahun: '',
	jenjang: [],
	prov: [],
	kab: [],
});

const initialFilterProvinsi = atom<FilterState>({
	page: 1,
	limit: 36,
});

const initialFilterKabKota = atom<FilterState>({
	page: 1,
	limit: 6,
	search: '',
});

const tempSelectedFilterKabKota = atom<SelectedProvinsiProps[]>([]);

export {
	initialFilterKabKota,
	initialFilterPemeriksa,
	initialFilterProvinsi,
	tempSelectedFilterKabKota,
};
