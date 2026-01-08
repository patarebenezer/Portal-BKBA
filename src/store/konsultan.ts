import { atom } from 'jotai';

import { FilterState } from '@/types/table/filter';

const konsultanFilterAtom = atom<FilterState>({
	page: 1,
	limit: 10,
	searchByKonsultan: '',
	searchByMadrasah: '',
	searchByNsm: '',
});

export { konsultanFilterAtom };
