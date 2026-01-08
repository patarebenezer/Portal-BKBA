import {
	Badge,
	Box,
	Flex,
	Icon,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
	Text,
	VStack,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import * as React from 'react';
import { IoArrowBack } from 'react-icons/io5';

import RealisasiMain from '@/components/reporting/summary/realisasi/RealisasiMain';
import SafeguardMain from '@/components/reporting/summary/safeguard/SafeguardMain';
export interface SummaryMainProps {}

/**
 * Main Components Summary Reporting
 * @date 16/06/2023 - 17:16:34
 *
 * @returns {*}
 */
const SummaryMain: React.FC<SummaryMainProps> = () => {
	const router = useRouter();
	const statusSpj = (item?: number) => {
		switch (item) {
			case 1:
				return (
					<Badge
						rounded="lg"
						px={3}
						fontSize="13px"
						textTransform="capitalize"
						color="red.500"
						bg="red.100"
					>
						Belum Mengisi
					</Badge>
				);
			case 2:
				return (
					<Badge
						rounded="lg"
						fontSize="13px"
						textTransform="capitalize"
						px={3}
						color="orange.400"
						bg="orange.100"
					>
						Sedang Mengisi
					</Badge>
				);
			default:
				return (
					<Badge
						rounded="lg"
						fontSize="13px"
						px={3}
						textTransform="capitalize"
						color="green"
						bg="green.100"
					>
						Selesai Mengisi
					</Badge>
				);
		}
	};
	return (
		<Box w="auto" m="30px" bg="white">
			<Flex
				alignItems="center"
				justify="flex-start"
				alignContent="center"
				alignSelf="center"
				gap={2}
			>
				<Box display="flex" onClick={() => router.back()} alignSelf="center">
					<Icon as={IoArrowBack} fontSize={22} cursor="pointer" />
				</Box>
				<Text
					fontSize={{ base: '11px', md: '16px', lg: '18px' }}
					fontWeight={600}
				>
					Ringkasan Pelaporan Realisasi BKBA Tahun Anggaran 2022
				</Text>
			</Flex>
			<Box
				bg="gray.50"
				border="1px"
				borderColor="gray.200"
				rounded="sm"
				px={6}
				py={2}
				my={6}
			>
				<Flex justify="space-between" alignItems="center">
					<VStack spacing={2} align="flex-start">
						<Text
							fontSize={{ base: '10px', md: '14px', lg: '16px' }}
							fontWeight={600}
						>
							MAN 1 Mojokerto
						</Text>
						<Text
							textAlign="left"
							fontSize={{ base: '10px', md: '12px', lg: '14px' }}
							fontWeight={400}
						>
							0237218712831 | Madrasah Aliyah (MA)
						</Text>
					</VStack>
					<Box>{statusSpj(3)}</Box>
				</Flex>
			</Box>
			<Tabs colorScheme="green" variant="enclosed">
				<TabList display="flex">
					<Tab fontSize={['12px', '14px']} fontWeight={500}>
						Realisasi BKBA
					</Tab>
					<Tab fontSize={['12px', '14px']} fontWeight={500}>
						Safeguard
					</Tab>
				</TabList>
				<TabPanels>
					<TabPanel px={0}>
						<RealisasiMain />
					</TabPanel>
					<TabPanel px={0}>
						<SafeguardMain />
					</TabPanel>
				</TabPanels>
			</Tabs>
		</Box>
	);
};

export default SummaryMain;
