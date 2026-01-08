import {
	Box,
	Button,
	Center,
	Flex,
	HStack,
	Icon,
	Spinner,
	Text,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import { ColumnDef } from '@tanstack/react-table';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import {
	HiOutlinePlus,
	HiOutlineUpload,
	HiOutlineVideoCamera,
} from 'react-icons/hi';
import { IoMdInformationCircleOutline } from 'react-icons/io';
import {
	IoArrowForwardSharp,
	IoEyeOutline,
	IoSyncCircleOutline,
} from 'react-icons/io5';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	ModePopup,
	PopupBerkasUpload,
} from '@/components/popup/PopupBerkasUpload';
import PopupDetailTable from '@/components/popup/PopupDetailTable';
import { ModeUpload } from '@/components/popup/PopupType';
import PopupVideoUpload from '@/components/popup/PopupVideoUpload';
import TableBkba from '@/components/table/TableBkba';

import { useLinkVideo } from '@/http/berkas/hooks/useLinkVideo';
import { useSyncErkam } from '@/http/pengadaan/hooks/useSyncErkam';

import { Berkas, PengadaanSync } from '@/types/pengadaan/pengadaan-sync';

export interface MadrasahHomeProps {}

const MadrasahHome: React.FC<MadrasahHomeProps> = () => {
	const { data: sessionData } = useSession();
	const { errorToast, successToast } = useClientToast();
	const router = useRouter();
	const nsm = sessionData?.user?.nsm ?? '';
	const {
		data: pengadaanData,
		isLoading: isLoadingPengadaanData,
		refetch: refetchPengadaanData,
		isFetching,
	} = useSyncErkam({ nsm });
	const { data: LinkVideoData, isLoading: isLoadingLinkVideoData } =
		useLinkVideo({ nsm });

	const berkasDisclosure = useDisclosure();
	const detailDisclosure = useDisclosure();
	const videoDisclosure = useDisclosure();

	const uploadedFileValidation = () => {
		if (
			pengadaanData?.some(
				(pengadaanItem) =>
					!pengadaanItem?.berkas_spj?.length ||
					!pengadaanItem?.berkas_realisasi?.length
			)
		) {
			return false;
		} else if (
			pengadaanData?.some(
				(pengadaanItem) =>
					(pengadaanItem.komponen_id === 3 ||
						pengadaanItem.komponen_id === 4) &&
					!!pengadaanItem?.berkas_realisasi?.length &&
					pengadaanItem?.berkas_realisasi?.length < 3
			)
		) {
			return false;
		} else {
			return true;
		}
	};

	const handleSinkronisasiErkam = async () => {
		const res = await refetchPengadaanData();
		try {
			if (res.isSuccess) {
				successToast({
					title: 'Sinkronisasi Berhasil',
					description: 'sinkronisasi data pelaporan berhasil',
				});
			} else {
				errorToast({
					title: 'Sinkronisasi Gagal',
					description: 'sinkronisasi data pelaporan gagal',
				});
			}
		} catch (error) {
			errorToast({
				title: 'gagal',
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				description: (error as any).message,
			});
		}
	};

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

	const [modePopup, setModePopup] = React.useState<ModePopup>(ModePopup.ADD);
	const [dataRealiasasiSelect, setDataRealiasasiSelect] = React.useState<
		Berkas[] | null
	>(null);
	const [komponenId, setKomponenId] = React.useState<number>(1);
	const [namaKomponen, setNamaKomponen] = React.useState<string>();

	const [modeUpload, setModeUpload] = React.useState<ModeUpload | null>(
		ModeUpload.SPJ
	);

	const [titlePopup, setTitlePopup] = React.useState<string>('');

	const openPopupDetail = React.useCallback(
		(itemNamaKomponen: string, itemKomponenId: number) => {
			setNamaKomponen(itemNamaKomponen);
			setKomponenId(itemKomponenId);
			detailDisclosure.onOpen();
		},
		[detailDisclosure]
	);

	const openPopupRealisasi = React.useCallback(
		(
			title: string,
			mode: ModePopup,
			modeTypeUpload: ModeUpload,
			detailDataRealisasi?: Berkas[],
			itemKomponenId?: number
		) => {
			setModeUpload(modeTypeUpload);
			setModePopup(mode);
			setDataRealiasasiSelect(detailDataRealisasi ?? null);
			setKomponenId(itemKomponenId ?? 1);
			setTitlePopup(title);
			berkasDisclosure.onOpen();
		},
		[berkasDisclosure]
	);

	const columns = React.useMemo<ColumnDef<PengadaanSync>[]>(
		() => [
			{
				header: 'No',
				accessorKey: 'no',
				cell: ({ row }) => {
					return <Box>{row.index + 1}</Box>;
				},
			},
			{
				header: 'KOMPONEN BKBA',
				accessorKey: 'bkba',
				cell: ({ row }) => {
					return (
						<Box textAlign="left">
							{row.original.nama_komponen}
							{(row.original.komponen_id === 3 ||
								row.original.komponen_id === 4) && (
								<HStack spacing={1}>
									<Icon
										as={IoMdInformationCircleOutline}
										color="red"
										fontSize={14}
									/>
									<Text fontSize="12px" fontWeight={400} color="red">
										Harus unggah minimal 3 foto : Sebelum Rehab, Proses Rehab,
										Setelah Rehab.
									</Text>
								</HStack>
							)}
						</Box>
					);
				},
			},
			{
				header: 'NOTA TRANSAKSI',
				accessorKey: 'nota',
				cell: ({ row }) => {
					const berkasSPJ = row.original?.berkas_spj?.length;
					if (berkasSPJ) {
						return (
							<Flex justifyContent="center" gap={5}>
								<Button
									fontWeight={500}
									color="blue.400"
									bg="transparent"
									_hover={{ bg: 'transparent' }}
									outlineColor="blue.400"
									w={{ base: '30px', md: '60px', lg: '60px' }}
									h={{ base: '30px', md: '40px', lg: '40px' }}
									onClick={() =>
										openPopupRealisasi(
											`Nota Transaksi`,
											ModePopup.VIEW,
											ModeUpload.SPJ,
											row.original.berkas_spj,
											row.original?.komponen_id
										)
									}
								>
									<Icon as={IoEyeOutline} fontSize={20} />
								</Button>
								<Button
									fontWeight={500}
									color="orange.300"
									bg="transparent"
									_hover={{ bg: 'transparent' }}
									outlineColor="orange.300"
									w={{ base: '30px', md: '60px', lg: '60px' }}
									h={{ base: '30px', md: '40px', lg: '40px' }}
									onClick={() =>
										openPopupRealisasi(
											`Nota Transaksi`,
											ModePopup.EDIT,
											ModeUpload.SPJ,
											row.original.berkas_spj,
											row.original?.komponen_id
										)
									}
								>
									<Icon as={HiOutlinePlus} fontSize={20} />
								</Button>
							</Flex>
						);
					} else {
						return (
							<Button
								fontWeight={500}
								fontSize="12px"
								color="gray.600"
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								outlineColor="gray.300"
								w={{ base: '30px', md: '60px', lg: '101px' }}
								h={{ base: '30px', md: '40px', lg: '40px' }}
								onClick={() =>
									openPopupRealisasi(
										'Nota Transaksi',
										ModePopup.ADD,
										ModeUpload.SPJ,
										row.original.berkas_spj,
										row.original.komponen_id
									)
								}
							>
								Unggah
								<Icon as={HiOutlineUpload} fontSize={20} />
							</Button>
						);
					}
				},
			},
			{
				header: 'BUKTI FOTO REALISASI',
				accessorKey: 'realisasi',
				cell: ({ row }) => {
					if (
						typeof row.original?.berkas_realisasi !== 'undefined' &&
						row.original?.berkas_realisasi?.length > 0
					) {
						return (
							<Flex justifyContent="center" gap={5}>
								<Button
									fontWeight={500}
									color="blue.400"
									bg="transparent"
									_hover={{ bg: 'transparent' }}
									outlineColor="blue.400"
									w={{ base: '30px', md: '60px', lg: '60px' }}
									h={{ base: '30px', md: '40px', lg: '40px' }}
									onClick={() =>
										openPopupRealisasi(
											'Foto Realisasi',
											ModePopup.VIEW,
											ModeUpload.REALISASI,
											row.original?.berkas_realisasi,
											row.original.komponen_id
										)
									}
								>
									<Icon as={IoEyeOutline} fontSize={20} />
								</Button>
								<Button
									fontWeight={500}
									color="orange.300"
									bg="transparent"
									_hover={{ bg: 'transparent' }}
									outlineColor="orange.300"
									w={{ base: '30px', md: '60px', lg: '60px' }}
									h={{ base: '30px', md: '40px', lg: '40px' }}
									onClick={() =>
										openPopupRealisasi(
											'Realisasi',
											ModePopup.EDIT,
											ModeUpload.REALISASI,
											row.original?.berkas_realisasi,
											row.original.komponen_id
										)
									}
								>
									<Icon as={HiOutlinePlus} fontSize={20} />
								</Button>
							</Flex>
						);
					} else {
						return (
							<Button
								fontWeight={500}
								fontSize="12px"
								color="gray.600"
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								outlineColor="gray.300"
								w={{ base: '30px', md: '60px', lg: '101px' }}
								h={{ base: '30px', md: '40px', lg: '40px' }}
								onClick={() =>
									openPopupRealisasi(
										'Realisasi',
										ModePopup.ADD,
										ModeUpload.REALISASI,
										row.original?.berkas_realisasi,
										row.original.komponen_id
									)
								}
							>
								Unggah
								<Icon as={HiOutlineUpload} fontSize={20} />
							</Button>
						);
					}
				},
			},
			{
				header: 'RINCIAN REALISASI',
				accessorKey: 'rincian',
				cell: ({ row }) => {
					return (
						<Box textAlign="center">
							<Button
								fontSize={{ base: '10px', md: '14px', lg: '14px' }}
								fontWeight={500}
								color="bkba.600"
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								gap={2}
								h={{ base: '30px', md: '40px', lg: '40px' }}
								onClick={() =>
									openPopupDetail(
										row.original.nama_komponen ?? '',
										row.original.komponen_id ?? 0
									)
								}
							>
								Lihat Rincian
							</Button>
						</Box>
					);
				},
			},
		],
		[openPopupDetail, openPopupRealisasi]
	);

	return (
		<Box as="section" bg="white" borderRadius={6}>
			<Flex
				px="40px"
				py="30px"
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				gap={{ base: 5 }}
				w={{ base: 'full', md: 'full', lg: 'full' }}
			>
				<Box
					justifyContent="left"
					flexDirection={['column', 'row']}
					w={{ base: 'full', md: 'full', lg: 'full' }}
				>
					<Text
						fontSize={{ base: '10px', md: '14px', lg: '16px' }}
						fontWeight={600}
					>
						Unggah Pelaporan Realisasi BKBA Tahun Anggaran{' '}
						{sessionData?.user?.tahun_anggaran}
					</Text>
					<Text
						mt={1}
						fontSize={{ base: '10px', md: '12px', lg: '14px' }}
						fontWeight={400}
					>
						{sessionData?.user?.nama} | {sessionData?.user?.nsm}
					</Text>
				</Box>
				<Box gap={5} flexDirection={['column', 'row']}>
					<HStack>
						<Tooltip
							label="Silakan masukkan link video dokumentasi (jika ada)"
							p={2}
							hasArrow
							placement="top"
							fontSize="xs"
							textAlign="center"
							borderRadius="md"
						>
							<Button
								fontSize={{ base: '10px', md: '14px', lg: '14px' }}
								fontWeight={500}
								color="blackAlpha.700"
								bg="transparent"
								mx={4}
								_hover={{ bg: 'transparent' }}
								outlineColor="blackAlpha.700"
								gap={2}
								h={{ base: '30px', md: '40px', lg: '40px' }}
								onClick={() => videoDisclosure.onOpen()}
							>
								{LinkVideoData ? 'Ubah' : 'Tambah'} Link Video
								<Icon as={HiOutlineVideoCamera} fontSize={15} />
							</Button>
						</Tooltip>
						<Tooltip
							label="Silakan klik Tombol ini untuk menarik data Realisasi ERKAM yang terbaru"
							hasArrow
							p={2}
							placement="top"
							fontSize="xs"
							textAlign="center"
							borderRadius="md"
						>
							<Button
								fontSize={{ base: '10px', md: '14px', lg: '14px' }}
								fontWeight={500}
								color="blackAlpha.700"
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								outlineColor="blackAlpha.700"
								gap={2}
								h={{ base: '30px', md: '40px', lg: '40px' }}
								onClick={() => handleSinkronisasiErkam()}
							>
								Sinkronisasi ERKAM
								<Icon as={IoSyncCircleOutline} fontSize={15} />
							</Button>
						</Tooltip>
					</HStack>
				</Box>
			</Flex>
			{isLoadingPengadaanData || isFetching || isLoadingLinkVideoData ? (
				<Center h="200px">
					<Spinner />
				</Center>
			) : (
				<>
					<Flex px="40px" alignItems="center" justifyContent="center">
						<TableBkba data={sortedPengadaanData ?? []} columns={columns} />
					</Flex>
					<Flex px="40px" pt="12px" alignItems="center">
						<Text
							fontSize="12px"
							fontWeight={400}
							fontStyle="italic"
							color="red"
						>
							*Catatan : Nota transaksi dan bukti foto bisa lebih dari satu foto
							dengan size maksimal 3 MB per foto.
						</Text>
					</Flex>
					<Flex
						px="40px"
						pt="12px"
						pb="40px"
						alignItems="center"
						justifyContent="flex-end"
					>
						<HStack>
							<Tooltip
								label="Pastikan sudah 3 file foto yang diunggah pada Komponen Rehab"
								p={2}
								hasArrow
								placement="left"
								fontSize="xs"
								textAlign="center"
								borderRadius="md"
								isDisabled={uploadedFileValidation()}
							>
								<Button
									disabled={!uploadedFileValidation()}
									fontSize={{ base: '10px', md: '14px', lg: '14px' }}
									fontWeight={500}
									color="white"
									bg={!uploadedFileValidation() ? 'gray' : 'green'}
									_hover={{
										bg: !uploadedFileValidation() ? 'gray.400' : 'bkba.600',
									}}
									gap={2}
									h={{ base: '30px', md: '40px', lg: '40px' }}
									onClick={() => router.push('/madrasah/preview')}
								>
									Lanjutkan
									<Icon as={IoArrowForwardSharp} fontSize={15} />
								</Button>
							</Tooltip>
						</HStack>
					</Flex>
				</>
			)}
			{modeUpload !== null && (
				<PopupBerkasUpload
					title={titlePopup}
					modeUpload={modeUpload}
					komponen_id={komponenId ?? -1}
					berkas={dataRealiasasiSelect ?? []}
					modePopup={modePopup}
					layoutDisclosure={berkasDisclosure}
				/>
			)}
			<PopupDetailTable
				nama_komponen={namaKomponen ?? ''}
				layoutDisclosure={detailDisclosure}
				nsm={nsm}
				komponen_id={komponenId ?? 1}
			/>
			<PopupVideoUpload
				layoutDisclosure={videoDisclosure}
				linkVideo={LinkVideoData?.file}
			/>
		</Box>
	);
};

export default MadrasahHome;
