import { Box } from '@chakra-ui/react';
import * as React from 'react';

import SuratTugasDownload from '@/components/safeguard/surat-tugas/SuratTugasDownload';
import SuratTugasForm from '@/components/safeguard/surat-tugas/SuratTugasForm';

import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export interface SuratTugasMainProps {
	suratTugasData: SuratTugas;
}

const SuratTugasMain: React.FC<SuratTugasMainProps> = ({ suratTugasData }) => {
	return (
		<Box>
			{suratTugasData?.setuju_komitmen ? (
				<SuratTugasDownload />
			) : (
				<SuratTugasForm suratTugasData={suratTugasData} />
			)}
		</Box>
	);
};

export default SuratTugasMain;
