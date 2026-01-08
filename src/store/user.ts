import { atom } from 'jotai';

const initialFilterUser = atom({
	page: 1,
	limit: 10,
});

export { initialFilterUser };
