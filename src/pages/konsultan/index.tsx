import {
	Box,
	Center,
	Flex,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Link,
	Select,
	Spinner,
	Text,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { HiSearch } from 'react-icons/hi';
import { useDebounce } from 'react-use';

import PaginationPelaporan from '@/components/konsultan/PaginationPelaporan';
import TablePelaporan from '@/components/konsultan/TablePelaporan';
import KonsultanLayout from '@/components/layouts/konsultan/KonsultanLayout';

import { konsultanFilterAtom } from '@/store/konsultan';

import { useAllMadrasahCianjur } from '@/http/konsultan/hooks/useAllMadrasahCianjur';
import { NextPageWithLayout } from '@/pages/page';
const KonsultanReportPage: NextPageWithLayout = () => {
	const [filter, setFilter] = useAtom(konsultanFilterAtom);
	const [search, setSearch] = React.useState<string>('');
	const [searchType, setSearchType] = React.useState<string>('nsm');
	const { data: madrasahCianjurData, isLoading } =
		useAllMadrasahCianjur(filter);

	useDebounce(
		() => {
			if (searchType === 'nsm') {
				setFilter((prev) => ({ ...prev, page: 1, searchByNsm: search }));
			} else if (searchType === 'madrasah') {
				setFilter((prev) => ({ ...prev, page: 1, searchByMadrasah: search }));
			} else {
				setFilter((prev) => ({ ...prev, page: 1, searchByKonsultan: search }));
			}
		},
		1000,
		[search]
	);

	return (
		<Box as="section" w="auto" m="30px" bg="white" borderRadius={6}>
			<Flex alignItems="center" w="auto" justifyContent="space-between" mb={4}>
				<Text
					fontSize={{ base: '12px', md: '14px', lg: '16px' }}
					fontWeight={600}
				>
					Data Madrasah Cianjur
				</Text>
				<Flex
					gap={4}
					justify="center"
					alignItems="center"
					flexDirection={{
						base: 'column',
						sm: 'column',
						lg: 'row',
						xl: 'row',
					}}
				>
					<Box>
						<InputGroup>
							<Input
								className="Input"
								bg="white"
								fontSize="sm"
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								w={{ base: 'auto', lg: '300px' }}
								variant="outline"
								_placeholder={{
									color: 'gray',
								}}
								placeholder="Pencarian..."
							/>
							<InputRightElement pointerEvents="none">
								<Icon as={HiSearch} color="gray.500" boxSize={5} />
							</InputRightElement>
						</InputGroup>
					</Box>
					<Text textAlign="center">Berdasarkan</Text>
					<Select
						_focusVisible={{
							outline: 'none',
						}}
						value={searchType}
						onChange={(e) => setSearchType(e.target.value)}
						borderColor="gray.300"
						fontSize="sm"
					>
						<option value="nsm">NSM</option>
						<option value="madrasah">Nama Madrasah</option>
						<option value="konsultan">Nama Konsultan</option>
					</Select>
				</Flex>
			</Flex>
			{isLoading ? (
				<Center h="350px">
					<Spinner />
				</Center>
			) : (
				<>
					<TablePelaporan
						madrasahCianjurData={madrasahCianjurData?.data || []}
					/>

					<Box py={4}>
						<PaginationPelaporan
							paginationData={madrasahCianjurData?.meta || {}}
						/>
					</Box>
					<Text fontWeight={700} fontSize="sm" fontStyle="italic">
						Materi Supervisi Cianjur bisa diakses melalui
						<Link
							color="green.500"
							isExternal
							href="https://drive.google.com/drive/u/2/folders/1ZRTMADQ8RVqp0tr4Zc17-BfNbdLVW79K"
							py={2}
							ml={1}
						>
							link ini
						</Link>
					</Text>
				</>
			)}
		</Box>
	);
};

KonsultanReportPage.getLayout = (page) => {
	return <KonsultanLayout pageTitle="Konsultan Report">{page}</KonsultanLayout>;
};
export default KonsultanReportPage;
