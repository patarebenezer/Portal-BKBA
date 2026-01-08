import { atom } from 'jotai';

const stepBarIdentifikasi = atom<number>(1);
const progressBarIdentifikasi = atom<number>(12.5);

export { progressBarIdentifikasi, stepBarIdentifikasi };
