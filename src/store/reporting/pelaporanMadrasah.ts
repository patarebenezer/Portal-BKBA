import { atom } from 'jotai';

const initialFilterPelaporanMadrasah = atom({
	page: 1,
	limit: 10,
});

export { initialFilterPelaporanMadrasah };
