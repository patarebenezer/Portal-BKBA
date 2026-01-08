import { atom } from 'jotai';

const initialFilterPelaporanKabko = atom({
	page: 1,
	limit: 10,
});

export { initialFilterPelaporanKabko };
