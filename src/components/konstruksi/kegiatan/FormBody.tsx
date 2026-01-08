import { Box } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import JenisBantuan from '@/components/konstruksi/kegiatan/form/JenisBantuan';
import RehabilitasiBerat from '@/components/konstruksi/kegiatan/form/RehabilitasiBerat';
import RehabilitasiCianjur from '@/components/konstruksi/kegiatan/form/RehabilitasiCianjur';
import RehabilitasiRinganSedang from '@/components/konstruksi/kegiatan/form/RehabilitasiRinganSedang';
import RehabilitasiSanitasiSehat from '@/components/konstruksi/kegiatan/form/RehabilitasiSanitasiSehat';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

import { getDataFromLocalStorage } from '@/util/getFile';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export interface FormBodyProps {
	kegiatanItem?: KegiatanKonstruksi;
}

/**
 * Kegiatan Konstruksi Form Body Page
 * @date 26/06/2023 - 15:07:38
 *
 * @returns {*}
 */
const FormBody: React.FC<FormBodyProps> = ({ kegiatanItem }) => {
	const [step] = useAtom(stepBarKegiatan);
	const kodeBantuanStorage = getDataFromLocalStorage('kode_bantuan');

	const getRehabilitasiComponents = (type?: string): JSX.Element => {
		if (type?.includes('bantuan_konstruksi_1')) {
			return <RehabilitasiRinganSedang kegiatanItem={kegiatanItem} />;
		}
		if (type?.includes('bantuan_konstruksi_2')) {
			return <RehabilitasiBerat kegiatanItem={kegiatanItem} />;
		}
		if (type?.includes('bantuan_konstruksi_3')) {
			return <RehabilitasiCianjur kegiatanItem={kegiatanItem} />;
		}
		return <RehabilitasiSanitasiSehat kegiatanItem={kegiatanItem} />;
	};

	const rehabilitasiComponents = getRehabilitasiComponents(kodeBantuanStorage);

	return (
		<Box>
			{step === 1 ? (
				<JenisBantuan kegiatanItem={kegiatanItem} />
			) : (
				rehabilitasiComponents
			)}
		</Box>
	);
};

export default FormBody;
