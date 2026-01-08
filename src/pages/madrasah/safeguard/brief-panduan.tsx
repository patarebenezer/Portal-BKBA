import { Box, Flex, HStack, Icon, Spinner, Text } from '@chakra-ui/react';
import React from 'react';
import { MdOutlineHealthAndSafety } from 'react-icons/md';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import BriefPanduanForm from '@/components/safeguard/brief-panduan/BriefPanduanForm';

import { useGetBriefPanduan } from '@/http/brief-panduan/hooks/useGetBriefPanduan';
import { NextPageWithLayout } from '@/pages/page';

import { BriefPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';

/**
 * Brief Panduan Page
 * @date 02/06/2023 - 18:34:04
 *
 * @returns
 */

const BriefPanduanPage: NextPageWithLayout = () => {
	const { data, isLoading } = useGetBriefPanduan();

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
					<Icon as={MdOutlineHealthAndSafety} color="bkba.600" />
				</Flex>
				<Text>
					Bukti Dokumentasi Briefing Panduan K4 & Kode Etik kepada Pekerja
					sebelum Konstruksi
				</Text>
			</HStack>
			<Box px={{ base: 4, md: 8 }} py={{ base: 2, md: 4 }}>
				{isLoading ? (
					<Flex justifyContent="center" pb={10}>
						<Spinner />
					</Flex>
				) : (
					<BriefPanduanForm briefPanduanData={data as BriefPanduan} />
				)}
			</Box>
		</Box>
	);
};

BriefPanduanPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Brief Panduan">{page}</MadrasahLayout>
	);
};
export default BriefPanduanPage;
