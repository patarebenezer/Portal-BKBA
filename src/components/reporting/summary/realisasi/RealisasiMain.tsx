import { Box, Button, Flex, Icon, Text, useDisclosure } from '@chakra-ui/react';
import * as React from 'react';
import { HiOutlinePhotograph } from 'react-icons/hi';
import { IoDocumentTextOutline } from 'react-icons/io5';

import PopupImagePreview from '@/components/popup/PopupImagePreview';
import { dummyData } from '@/components/reporting/summary/realisasi/dummyData';
import TablePreview from '@/components/table/TablePreview';

import { Berkas } from '@/types/pengadaan/pengadaan-sync';

export interface RealisasiMainProps {}

/**
 * Main Components realisasi - Summary reporting
 * @date 16/06/2023 - 17:17:29
 *
 * @returns {*}
 */
const RealisasiMain: React.FC<RealisasiMainProps> = () => {
	const popupDisclosure = useDisclosure();
	const [komponenId, setKomponenId] = React.useState<number>(0);
	const [title, setTitle] = React.useState<string>('');
	const [filePengadaan, setFilePengadaan] = React.useState<Berkas[]>([]);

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
		<Box w="auto" bg="white">
			{dummyData?.map((data, index) => {
				return (
					<Flex
						key={Number(index)}
						p={6}
						mb={6}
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
			})}
			<PopupImagePreview
				komponenId={komponenId}
				filePengadaan={filePengadaan}
				title={title}
				layoutDisclosure={popupDisclosure}
			/>
		</Box>
	);
};

export default RealisasiMain;
