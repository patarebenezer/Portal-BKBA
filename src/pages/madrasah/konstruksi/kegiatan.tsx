import { Box, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { IoNewspaperOutline } from 'react-icons/io5';

import KegiatanMain from '@/components/konstruksi/kegiatan/KegiatanMain';
import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Kegiatan Konstruksi Page
 * @date 26/06/2023 - 09:04:05
 *
 * @returns
 */
const KegiatanPage: NextPageWithLayout = () => {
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
					<Icon as={IoNewspaperOutline} color="bkba.600" />
				</Flex>
				<Text>Informasi Kegiatan Konstruksi</Text>
			</HStack>
			<KegiatanMain />
		</Box>
	);
};

KegiatanPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Konstruksi Informasi Kegiatan Konstruksi">
			{page}
		</MadrasahLayout>
	);
};
export default KegiatanPage;
