import { Box } from '@chakra-ui/react';
import * as React from 'react';

import PelaporanMadrasahHeader from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahHeader';
import PelaporanMadrasahPagination from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahPagination';
import PelaporanMadrasahTable from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahTable';

import {
	dummyData,
	dummyPagination,
} from '@/types/reporting/madrasah/pelaporanMadrasah';
export interface PelaporanMadrasahMainProps {}

/**
 * Table Main Pelaporan Madrasah
 * @date 16/06/2023 - 17:14:41
 *
 * @returns {*}
 */
const PelaporanMadrasahMain: React.FC<PelaporanMadrasahMainProps> = () => {
	return (
		<Box w="auto" m="30px" bg="white">
			<PelaporanMadrasahHeader />
			<PelaporanMadrasahTable pelaporanMadrasahData={dummyData ?? []} />
			<Box py={4}>
				<PelaporanMadrasahPagination paginationData={dummyPagination ?? {}} />
			</Box>
		</Box>
	);
};

export default PelaporanMadrasahMain;
