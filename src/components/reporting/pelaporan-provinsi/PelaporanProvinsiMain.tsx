import { Box } from '@chakra-ui/react';
import * as React from 'react';

import PelaporanProvinsiHeader from '@/components/reporting/pelaporan-provinsi/PelaporanProvinsiHeader';
import PelaporanProvinsiPagination from '@/components/reporting/pelaporan-provinsi/PelaporanProvinsiPagination';
import PelaporanProvinsiTable from '@/components/reporting/pelaporan-provinsi/PelaporanProvinsiTable';

import {
	dummyData,
	dummyPagination,
} from '@/types/reporting/provinsi/pelaporanProvinsi';
export interface PelaporanProvinsiMainProps {}

/**
 * Table Main Pelaporan provinsi
 * @date 16/06/2023 - 17:15:09
 *
 * @returns {*}
 */
const PelaporanProvinsiMain: React.FC<PelaporanProvinsiMainProps> = () => {
	return (
		<Box w="auto" m="30px" bg="white">
			<PelaporanProvinsiHeader />
			<PelaporanProvinsiTable pelaporanProvinsiData={dummyData ?? []} />
			<Box py={4}>
				<PelaporanProvinsiPagination paginationData={dummyPagination ?? {}} />
			</Box>
		</Box>
	);
};

export default PelaporanProvinsiMain;
