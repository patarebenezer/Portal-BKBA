import {
	Box,
	Button,
	Flex,
	Icon,
	Link,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import React, { useCallback, useState } from 'react';
import { HiOutlinePhotograph, HiOutlineVideoCamera } from 'react-icons/hi';
import { IoArrowBack, IoDocumentTextOutline } from 'react-icons/io5';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import PopupImagePreview from '@/components/popup/PopupImagePreview';
import TablePreview from '@/components/table/TablePreview';

import { useLinkVideo } from '@/http/berkas/hooks/useLinkVideo';
import { useAllPengadaan } from '@/http/pengadaan/hooks/useAllPengadaan';
import { usePostPengadaan } from '@/http/pengadaan/hooks/usePostPengadaan';
import { useStatusPengadaan } from '@/http/pengadaan/hooks/useStatusPengadaan';
import { NextPageWithLayout } from '@/pages/page';

import { Berkas } from '@/types/pengadaan/allPengadaan';

const MadrasahHomePage: NextPageWithLayout = () => {
	const { data: sessionData } = useSession();
	const popupDisclosure = useDisclosure();
	const [komponenId, setKomponenId] = useState<number>(0);
	const [title, setTitle] = useState<string>('');
	const [filePengadaan, setFilePengadaan] = useState<Berkas[]>([]);

	const nsm = sessionData?.user?.nsm ?? '';
	const tahunAnggaran = sessionData?.user?.tahun_anggaran ?? '';
	const { data: pengadaanData, isLoading: isLoadingPengadaanData } =
		useAllPengadaan({ nsm });
	const { data: statusPengadaan } = useStatusPengadaan({ nsm });
	const { data: LinkVideoData, isLoading: isLoadingLinkVideoData } =
		useLinkVideo({ nsm });
	const isLoading = isLoadingPengadaanData || isLoadingLinkVideoData;

	const openPopupImage = useCallback(
		(komponenId: number, title: string, filePengadaan?: Berkas[]) => {
			setKomponenId(komponenId);
			setTitle(title);
			setFilePengadaan(filePengadaan || []);
			popupDisclosure.onOpen();
		},
		[popupDisclosure]
	);
	const router = useRouter();

	const { mutateAsync: submitPengadaan, isLoading: submitLoading } =
		usePostPengadaan();

	async function handleSubmitPengadaan() {
		return await submitPengadaan(
			{ nsm: nsm, tahun: tahunAnggaran },
			{
				onSuccess: async () => {
					router.push('/madrasah');
				},
			}
		);
	}
	const sortedPengadaanData = pengadaanData?.sort((a, b) => {
		const asc = a.komponen_id ?? 1;
		const desc = b.komponen_id ?? 1;
		if (asc < desc) {
			return -1;
		}
		if (asc > desc) {
			return 1;
		}
		return 0;
	});

	return (
		<Box as="section" pb="24px" bg="white" borderRadius={6}>
			<Flex
				px="40px"
				py="30px"
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				w={{ base: 'full', md: 'full', lg: 'full' }}
			>
				<Flex>
					<Flex flex="1" gap="4" alignItems="center" flexWrap="wrap">
						<Box onClick={() => router.back()}>
							<Icon as={IoArrowBack} fontSize={22} cursor="pointer" />
						</Box>
						<Box>
							<Text
								fontSize={{ base: '10px', md: '14px', lg: '16px' }}
								fontWeight={600}
							>
								Ringkasan Pelaporan Realisasi BKBA Tahun Anggaran{' '}
								{sessionData?.user?.tahun_anggaran}
							</Text>
							<Text
								textAlign="left"
								fontSize={{ base: '10px', md: '12px', lg: '14px' }}
								fontWeight={400}
							>
								{sessionData?.user?.nama} | {sessionData?.user?.nsm}
							</Text>
						</Box>
					</Flex>
				</Flex>
			</Flex>
			<Box flexDirection={['column', 'row']} px="10">
				{isLoading ? (
					<Flex justifyContent="center" pb={10}>
						<Spinner />
					</Flex>
				) : (
					sortedPengadaanData?.map((data, index) => {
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
				{LinkVideoData && !isLoading && (
					<Flex
						px="8"
						py="4"
						mb="6"
						bg="gray.100"
						borderRadius="md"
						flexDirection="column"
					>
						<Box
							display="flex"
							justifyContent="space-between"
							alignItems="center"
						>
							<Text
								fontSize={{ base: '10px', md: '14px', lg: '16px' }}
								fontWeight={600}
							>
								Link Video Dokumentasi Pelaporan BKBA
							</Text>
							<Link isExternal href={LinkVideoData.file}>
								<Button
									fontSize={{ base: '12px', md: '14px', lg: '14px' }}
									fontWeight={500}
									color="green.500"
									bg="white"
									border="2px solid"
									borderColor="green.500"
									h={{ base: '30px', md: '40px', lg: '40px' }}
								>
									Link Video
									<Icon as={HiOutlineVideoCamera} fontSize={20} ml={2} />
								</Button>
							</Link>
						</Box>
					</Flex>
				)}
			</Box>
			{!isLoading && statusPengadaan?.status_id === 3 && (
				<Flex
					px="40px"
					py="8px"
					alignItems="center"
					justifyContent="flex-end"
					gap={4}
				>
					<Button
						fontSize={{ base: '10px', md: '14px', lg: '14px' }}
						fontWeight={500}
						color="white"
						isLoading={submitLoading}
						bg="bkba.500"
						_hover={{ bg: 'bkba.500' }}
						gap={2}
						onClick={() => router.push('/madrasah/report')}
						h={{ base: '30px', md: '40px', lg: '40px' }}
					>
						Ubah Data
					</Button>
					<Button
						fontSize={{ base: '10px', md: '14px', lg: '14px' }}
						fontWeight={500}
						color="white"
						isLoading={submitLoading}
						bg="bkba.500"
						_hover={{ bg: 'bkba.500' }}
						gap={2}
						onClick={() => router.push('/madrasah')}
						h={{ base: '30px', md: '40px', lg: '40px' }}
					>
						Simpan Data
					</Button>
				</Flex>
			)}
			{!isLoading && statusPengadaan?.status_id !== 3 && (
				<Flex px="40px" py="8px" alignItems="center" justifyContent="flex-end">
					<Button
						fontSize={{ base: '10px', md: '14px', lg: '14px' }}
						fontWeight={500}
						color="white"
						isLoading={submitLoading}
						bg="bkba.500"
						_hover={{ bg: 'bkba.500' }}
						gap={2}
						onClick={() => handleSubmitPengadaan()}
						h={{ base: '30px', md: '40px', lg: '40px' }}
					>
						Kirim Laporan
					</Button>
				</Flex>
			)}
			<PopupImagePreview
				komponenId={komponenId}
				filePengadaan={filePengadaan}
				title={title}
				layoutDisclosure={popupDisclosure}
			/>
		</Box>
	);
};

MadrasahHomePage.getLayout = (page) => {
	return <MadrasahLayout pageTitle="Madrasah View">{page}</MadrasahLayout>;
};
export default MadrasahHomePage;
