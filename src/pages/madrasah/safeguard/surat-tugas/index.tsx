import { Box, Flex, HStack, Icon, Spinner, Text } from '@chakra-ui/react';
import React from 'react';
import { HiOutlineDocumentText } from 'react-icons/hi';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import SuratTugasMain from '@/components/safeguard/surat-tugas/SuratTugasMain';

import { useGetSuratTugas } from '@/http/surat-tugas/hooks/useGetSuratTugas';
import { NextPageWithLayout } from '@/pages/page';

import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

const SuratTugasPage: NextPageWithLayout = () => {
	const { data: suratTugasData, isLoading } = useGetSuratTugas();

	return (
		<Box bg="white" borderRadius={6}>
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
					<Icon as={HiOutlineDocumentText} color="bkba.600" />
				</Flex>
				<Text>Surat Tugas Pekerja Konstruksi</Text>
			</HStack>
			{isLoading && !suratTugasData ? (
				<Flex justifyContent="center" pt={20}>
					<Spinner />
				</Flex>
			) : (
				<SuratTugasMain suratTugasData={suratTugasData as SuratTugas} />
			)}
		</Box>
	);
};

SuratTugasPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Surat Tugas">{page}</MadrasahLayout>
	);
};
export default SuratTugasPage;
