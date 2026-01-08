import {
	Box,
	Button,
	Flex,
	Icon,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { HiOutlinePhotograph } from 'react-icons/hi';
import { IoArrowBack, IoDocumentTextOutline } from 'react-icons/io5';

import PemeriksaLayout from '@/components/layouts/pemeriksa/PemeriksaLayout';
import PopupImagePreview from '@/components/popup/PopupImagePreview';
import TablePreview from '@/components/table/TablePreview';

import { useAllPengadaan } from '@/http/pengadaan/hooks/useAllPengadaan';
import { NextPageWithLayout } from '@/pages/page';

import { Berkas } from '@/types/pengadaan/allPengadaan';

const PemeriksaPreviewPage: NextPageWithLayout = () => {
	const router = useRouter();
	const popupDisclosure = useDisclosure();
	const [komponenId, setKomponenId] = useState<number>(0);
	const [title, setTitle] = useState<string>('');
	const [filePengadaan, setFilePengadaan] = useState<Berkas[]>([]);

	const nsm = router.query.nsm as string;
	const { data: pengadaanData, isLoading } = useAllPengadaan({ nsm });

	const openPopupImage = (
		komponenId: number,
		title: string,
		filePengadaan?: Berkas[]
	) => {
		setKomponenId(komponenId);
		setTitle(title);
		setFilePengadaan(filePengadaan || []);
		popupDisclosure.onOpen();
	};

	return (
		<Box as="section" bg="white" borderRadius={6}>
			<Flex
				px="30px"
				py="24px"
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				w={{ base: 'full', md: 'full', lg: 'full' }}
			>
				<Flex>
					<Flex flex="1" gap="4" alignItems="center" flexWrap="wrap">
						<Box onClick={() => router.push('/pemeriksa/report')}>
							<Icon as={IoArrowBack} fontSize={22} cursor="pointer" />
						</Box>
						<Box>
							<Text
								fontSize={{ base: '10px', md: '14px', lg: '16px' }}
								fontWeight={600}
							>
								Ringkasan Pelaporan Realisasi BKBA Tahun Anggaran{' '}
								{pengadaanData?.[0].data?.[0].data?.[0].tahun}
							</Text>
							<Text
								textAlign="left"
								fontSize={{ base: '10px', md: '12px', lg: '14px' }}
								fontWeight={400}
							>
								{pengadaanData?.[0].data?.[0].data?.[0].nama_madrasah} | {nsm}
							</Text>
						</Box>
					</Flex>
				</Flex>
			</Flex>
			<Box flexDirection={['column', 'row']} px="8">
				{isLoading ? (
					<Flex justifyContent="center" pb={10}>
						<Spinner />
					</Flex>
				) : (
					pengadaanData?.map((data, index) => {
						return (
							<Flex
								key={Number(index)}
								p="8"
								mb="6"
								bg="gray.100"
								borderRadius="md"
								flexDirection="column"
							>
								<Box
									display="flex"
									justifyContent="space-between"
									alignItems="center"
									mb={6}
								>
									<Text
										fontSize={{ base: '10px', md: '14px', lg: '16px' }}
										fontWeight={600}
									>
										{`${index + 1}. ${data.nama_komponen}`}
									</Text>
									<Box>
										<Button
											fontSize={{ base: '12px', md: '14px', lg: '14px' }}
											fontWeight={500}
											mx="4"
											color="blue.600"
											bg="white"
											border="2px solid"
											borderColor="blue.600"
											onClick={() =>
												openPopupImage(
													Number(data.komponen_id),
													'Nota Transaksi',
													data.berkas_spj
												)
											}
											h={{ base: '30px', md: '40px', lg: '40px' }}
										>
											Lihat Nota
											<Icon as={IoDocumentTextOutline} fontSize={20} ml={2} />
										</Button>
										<Button
											fontSize={{ base: '12px', md: '14px', lg: '14px' }}
											fontWeight={500}
											mx="2"
											color="green.500"
											bg="white"
											border="2px solid"
											borderColor="green.500"
											onClick={() =>
												openPopupImage(
													Number(data.komponen_id),
													'Foto Realisasi',
													data.berkas_realisasi
												)
											}
											h={{ base: '30px', md: '40px', lg: '40px' }}
										>
											Lihat Foto
											<Icon as={HiOutlinePhotograph} fontSize={20} ml={2} />
										</Button>
									</Box>
								</Box>
								<TablePreview pengadaanData={data} />
							</Flex>
						);
					})
				)}
			</Box>
			<PopupImagePreview
				komponenId={komponenId}
				filePengadaan={filePengadaan}
				title={title}
				layoutDisclosure={popupDisclosure}
			/>
		</Box>
	);
};

PemeriksaPreviewPage.getLayout = (page) => {
	return <PemeriksaLayout pageTitle="Pemeriksa View">{page}</PemeriksaLayout>;
};
export default PemeriksaPreviewPage;
