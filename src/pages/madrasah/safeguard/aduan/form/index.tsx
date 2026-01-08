import { Box, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import React from 'react';
import { GoMailRead } from 'react-icons/go';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import FormBody from '@/components/safeguard/aduan/aduan-form/FormBody';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Form add aduan data
 * @date 07/06/2023 - 09:49:25
 *
 * @returns
 */
const AduanPage: NextPageWithLayout = () => {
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
					<Icon as={GoMailRead} color="bkba.600" />
				</Flex>
				<Text>Aduan</Text>
			</HStack>
			<FormBody />
		</Box>
	);
};

AduanPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Tambah Aduan">{page}</MadrasahLayout>
	);
};
export default AduanPage;
