import { atom } from 'jotai';

const initialFilterAduan = atom({
	page: 1,
	limit: 10,
});

const stepBarAduan = atom<number>(1);
const progressBarAduan = atom<number>(33.33);

export { initialFilterAduan, progressBarAduan, stepBarAduan };
