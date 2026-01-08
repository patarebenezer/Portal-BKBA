import { Box, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { MdOutlineManageSearch } from 'react-icons/md';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import IdentifikasiMonitoringMain from '@/components/safeguard/identifikasi-monitoring/IdentifikasiMonitoringMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Identifikasi Monitoring Page
 * @date 07/06/2023 - 13:04:48
 *
 * @returns
 */
const IdentifikasiMonitoringPage: NextPageWithLayout = () => {
	return (
		<Box as="section" bg="white" borderRadius={6}>
			<HStack
				alignItems="center"
				fontSize={{ base: '14px', md: '16px' }}
				fontWeight="600"
				color="gray.800"
				bg="gray.50"
				px={{ base: 4, md: 8 }}
				py={{ base: 2, md: 3 }}
				gap={1}
			>
				<Flex p={1} bg="white" rounded="sm" shadow="base">
					<Icon as={MdOutlineManageSearch} color="bkba.600" />
				</Flex>
				<Text>Identifikasi dan Monitoring Dampak Lingkungan & Sosial</Text>
			</HStack>
			<IdentifikasiMonitoringMain />
		</Box>
	);
};

IdentifikasiMonitoringPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Brief Panduan">{page}</MadrasahLayout>
	);
};
export default IdentifikasiMonitoringPage;
