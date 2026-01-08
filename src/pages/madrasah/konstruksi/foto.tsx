import { Box, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { BiPhotoAlbum } from 'react-icons/bi';

import FotoMain from '@/components/konstruksi/foto/FotoMain';
import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Konstruksi Foto Page
 * @date 27/06/2023 - 16:05:52
 *
 * @returns
 */
const FotoPage: NextPageWithLayout = () => {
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
					<Icon as={BiPhotoAlbum} color="bkba.600" />
				</Flex>
				<Text>Foto</Text>
			</HStack>
			<FotoMain />
		</Box>
	);
};

FotoPage.getLayout = (page) => {
	return <MadrasahLayout pageTitle="Konstruksi Foto">{page}</MadrasahLayout>;
};
export default FotoPage;
