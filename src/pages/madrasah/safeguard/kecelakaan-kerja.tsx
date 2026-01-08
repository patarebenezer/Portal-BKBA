import {
	Box,
	Center,
	Flex,
	HStack,
	Icon,
	Spinner,
	Text,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { FiXCircle } from 'react-icons/fi';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import KecelakaanKerjaHeader from '@/components/safeguard/kecelakaan-kerja/KecelakaanKerjaHeader';
import KecelakaanKerjaPagination from '@/components/safeguard/kecelakaan-kerja/KecelakaanKerjaPagination';
import KecelakaanKerjaTable from '@/components/safeguard/kecelakaan-kerja/KecelakaanKerjaTable';

import { initialFilterKecelakaanKerja } from '@/store/safeguard/kecelakaanKerja';

import { useGetKecelakaanKerja } from '@/http/kecelakaan-kerja/hooks/useGetKecelakaanKerja';
import { NextPageWithLayout } from '@/pages/page';

/**
 * Kecelakaan kerja page
 * @date 06/06/2023 - 13:03:39
 *
 * @returns
 */
const KecelakaanKerjaPage: NextPageWithLayout = () => {
	const [filter] = useAtom(initialFilterKecelakaanKerja);

	const { data, isLoading } = useGetKecelakaanKerja(filter);

	return (
		<Box as="section" bg="white" borderRadius={6} w="full">
			<HStack
				alignItems="center"
				fontSize={{ base: '14px', md: '16px' }}
				fontWeight="600"
				color="gray.800"
				borderBottom="1px solid"
				borderColor="gray.300"
				bg="gray.50"
				px={{ base: 4, md: 8 }}
				py={{ base: 2, md: 3 }}
				gap={1}
			>
				<Flex p={1} bg="white" rounded="sm" shadow="base">
					<Icon as={FiXCircle} color="bkba.600" />
				</Flex>
				<Text>Kecelakaan Kerja</Text>
			</HStack>
			<Box p={{ base: 2, md: 6 }} w="full">
				{isLoading ? (
					<Center h="350px">
						<Spinner />
					</Center>
				) : (
					<>
						<KecelakaanKerjaHeader />
						<KecelakaanKerjaTable kecelakaanKerjaData={data?.data ?? []} />
						<Box py={4}>
							<KecelakaanKerjaPagination paginationData={data?.meta ?? {}} />
						</Box>
					</>
				)}
			</Box>
		</Box>
	);
};

KecelakaanKerjaPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Kecelakaan Kerja">
			{page}
		</MadrasahLayout>
	);
};
export default KecelakaanKerjaPage;
