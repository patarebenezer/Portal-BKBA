import { Box } from '@chakra-ui/react';
import * as React from 'react';

import Aduan from '@/components/reporting/summary/safeguard/components/Aduan';
import BriefingPanduan from '@/components/reporting/summary/safeguard/components/BriefingPanduan';
import IdentfikasiMonitoring from '@/components/reporting/summary/safeguard/components/IdentfikasiMonitoring';
import KecelakaanKerja from '@/components/reporting/summary/safeguard/components/KecelakaanKerja';
import KotakAdauan from '@/components/reporting/summary/safeguard/components/KotakAdauan';
import PengelolaanSampah from '@/components/reporting/summary/safeguard/components/PengelolaanSampah';
import SuratTugas from '@/components/reporting/summary/safeguard/components/SuratTugas';
import {
	safeguardAduan,
	safeguardBriefing,
	safeguardIdentifikasi,
	safeguardKecelekaanKerja,
	safeguardKotakAduan,
	safeguardPengelolaanSampah,
	safeguardSuratTugas,
} from '@/components/reporting/summary/safeguard/dummyData';

export interface SafeguardMainProps {}

/**
 * Main Components safeguard - Summary reporting
 * @date 16/06/2023 - 17:18:19
 *
 * @returns {*}
 */
const SafeguardMain: React.FC<SafeguardMainProps> = () => {
	return (
		<Box w="auto" bg="white">
			<KotakAdauan kotakAdauanData={safeguardKotakAduan} />
			<SuratTugas suratTugasData={safeguardSuratTugas} />
			<BriefingPanduan briefPanduanData={safeguardBriefing} />
			<IdentfikasiMonitoring identifikasiData={safeguardIdentifikasi} />
			<PengelolaanSampah pengelolaanSampahData={safeguardPengelolaanSampah} />
			<KecelakaanKerja kecelakaanKerjaData={safeguardKecelekaanKerja} />
			<Aduan aduanData={safeguardAduan} />
		</Box>
	);
};

export default SafeguardMain;
