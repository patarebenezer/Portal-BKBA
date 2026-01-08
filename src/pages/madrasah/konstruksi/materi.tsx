import { Box, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { HiOutlineDocumentText } from 'react-icons/hi';

import MateriMain from '@/components/konstruksi/materi/MateriMain';
import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Materi Page
 * @date 05/07/2023 - 11:17:57
 *
 * @returns
 */

const MateriPage: NextPageWithLayout = () => {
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
					<Icon as={HiOutlineDocumentText} color="bkba.600" />
				</Flex>
				<Text>Materi Konstruksi</Text>
			</HStack>
			<MateriMain />
		</Box>
	);
};

MateriPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Konstruksi Dokumen Perencanaan">
			{page}
		</MadrasahLayout>
	);
};
export default MateriPage;
