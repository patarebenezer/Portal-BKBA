import { Box } from '@chakra-ui/react';
import * as React from 'react';

import PelaporanKabkoHeader from '@/components/reporting/pelaporan-kabko/PelaporanKabkoHeader';
import PelaporanKabkoPagination from '@/components/reporting/pelaporan-kabko/PelaporanKabkoPagination';
import PelaporanKabkoTable from '@/components/reporting/pelaporan-kabko/PelaporanKabkoTable';

import {
	dummyData,
	dummyPagination,
} from '@/types/reporting/kabko/pelaporanKabko';
export interface PelaporanKabkoMainProps {}

/**
 * Table Main Pelaporan Kabko
 * @date 16/06/2023 - 17:14:16
 *
 * @returns {*}
 */
const PelaporanKabkoMain: React.FC<PelaporanKabkoMainProps> = () => {
	return (
		<Box w="auto" m="30px" bg="white">
			<PelaporanKabkoHeader />
			<PelaporanKabkoTable pelaporanKabkoData={dummyData ?? []} />
			<Box py={4}>
				<PelaporanKabkoPagination paginationData={dummyPagination ?? {}} />
			</Box>
		</Box>
	);
};

export default PelaporanKabkoMain;
