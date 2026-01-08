import { Box, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { MdRecycling } from 'react-icons/md';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import PengelolaanSampahMain from '@/components/safeguard/pengelolaan-sampah/PengelolaanSampahMain';

import { NextPageWithLayout } from '@/pages/page';

const PengelolaanSampahPage: NextPageWithLayout = () => {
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
					<Icon as={MdRecycling} color="bkba.600" />
				</Flex>
				<Text>Pengelolaan Sampah Elektronik (BKBA)</Text>
			</HStack>
			<PengelolaanSampahMain />
		</Box>
	);
};

PengelolaanSampahPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Pengelolaan Sampah">
			{page}
		</MadrasahLayout>
	);
};
export default PengelolaanSampahPage;
