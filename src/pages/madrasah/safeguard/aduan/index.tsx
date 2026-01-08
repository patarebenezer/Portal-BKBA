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
import Cookies from 'js-cookie';
import React from 'react';
import { GoMailRead } from 'react-icons/go';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import AduanHeader from '@/components/safeguard/aduan/AduanHeader';
import AduanPagination from '@/components/safeguard/aduan/AduanPagination';
import AduanTable from '@/components/safeguard/aduan/AduanTable';

import {
	initialFilterAduan,
	progressBarAduan,
	stepBarAduan,
} from '@/store/safeguard/aduan';

import { useGetAduan } from '@/http/aduan/hooks/useGetAduan';
import { NextPageWithLayout } from '@/pages/page';

/**
 * Aduan page
 * @date 07/06/2023 - 09:48:21
 *
 * @returns
 */
const AduanPage: NextPageWithLayout = () => {
	const [filter] = useAtom(initialFilterAduan);
	const [, setProgressBar] = useAtom(progressBarAduan);
	const [, setStepBar] = useAtom(stepBarAduan);
	const { data, isLoading } = useGetAduan(filter);

	React.useEffect(() => {
		Cookies.remove('aduan-form');
		localStorage.removeItem('aduan-file');
		setProgressBar(progressBarAduan.init);
		setStepBar(stepBarAduan.init);
	}, [setProgressBar, setStepBar]);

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
			<Box p={{ base: 2, md: 6 }} w="full">
				{isLoading ? (
					<Center h="350px">
						<Spinner />
					</Center>
				) : (
					<>
						<AduanHeader />
						<AduanTable aduanData={data?.data ?? []} />
						<Box py={4}>
							<AduanPagination paginationData={data?.meta ?? {}} />
						</Box>
					</>
				)}
			</Box>
		</Box>
	);
};

AduanPage.getLayout = (page) => {
	return <MadrasahLayout pageTitle="Safeguard Aduan">{page}</MadrasahLayout>;
};
export default AduanPage;
