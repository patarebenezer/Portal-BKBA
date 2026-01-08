import {
	Box,
	Flex,
	Grid,
	GridItem,
	ListItem,
	OrderedList,
	Text,
} from '@chakra-ui/react';

const ReportingStep = () => {
	const stepData = [
		{ no: 1, title: 'Klik tombol mulai pelaporan' },
		{ no: 2, title: 'Klik sinkronisasi untuk tarik data dari ERKAM' },
		{ no: 3, title: 'Lihat rincian dari setiap komponen biaya' },
		{ no: 4, title: 'Unggah foto Nota Transaksi' },
		{ no: 8, title: 'Cetak Laporan dalam format PDF' },
		{ no: 7, title: 'Klik kirim laporan' },
		{ no: 6, title: 'Cek foto yang sudah diunggah' },
		{
			no: 5,
			title:
				'Unggah foto Bukti Realisasi, jika ada  video dokumentasi dapat disertakan',
		},
	];

	const styles = {
		horizontalLine: {
			content: '""',
			pos: 'absolute',
			left: '100%',
			borderBottom: '7px solid',
			borderColor: 'bkba.500',
			w: '15%',
		},
		curvedTop: {
			content: '""',
			pos: 'absolute',
			left: '100%',
			borderTopRightRadius: '20px',
			paddingBottom: '50px',
			marginTop: '35%',
			border: '7px solid',
			borderColor: 'bkba.500',
			borderLeft: 'transparent',
			borderBottom: 'transparent',
			w: '22%',
		},
		curvedBottom: {
			content: '""',
			pos: 'absolute',
			left: '100%',
			borderBottomRightRadius: '20px',
			paddingTop: '50px',
			marginBottom: '35%',
			border: '7px solid',
			borderColor: 'bkba.500',
			borderLeft: 'transparent',
			borderTop: 'transparent',
			w: '22%',
		},
	};

	const stepLine = (no?: number) => {
		switch (no) {
			case 4:
				return styles.curvedTop;
			case 5:
				return styles.curvedBottom;
			default:
				return styles.horizontalLine;
		}
	};

	return (
		<>
			<Box
				py={6}
				flexWrap="wrap"
				justifyContent="center"
				gap={3}
				display="flex"
				flexDir="row"
			>
				<Grid templateColumns="repeat(4, 1fr)" gap={4}>
					{stepData?.map((stepItem) => (
						<GridItem key={stepItem.no}>
							<Flex
								bgColor="gray.100"
								_hover={{
									background: 'gray.100',
								}}
								w="146px"
								h="86px"
								p={4}
								alignItems="center"
								rounded="md"
								fontSize="11px"
								position="relative"
								_after={stepLine(stepItem.no)}
							>
								{stepItem.title}
								<Flex
									position="absolute"
									left="-3"
									top="-3"
									w="26px"
									h="26px"
									rounded="full"
									bg="bkba.500"
									justifyContent="center"
									alignItems="center"
								>
									<Text textColor="white" fontWeight="bold">
										{stepItem.no}
									</Text>
								</Flex>
							</Flex>
						</GridItem>
					))}
				</Grid>
			</Box>
			<Text
				color="bkba.500"
				fontSize="11px"
				fontWeight={700}
				textAlign="left"
				w="52%"
			>
				Ketentuan data yang diunggah:
			</Text>
			<OrderedList w="50%" fontSize="11px">
				<ListItem>
					Data yang perlu diunggah adalah nota kuitansi dan foto bukti
					realisasi.
				</ListItem>
				<ListItem>Data yang diunggah berupa foto dengan format image.</ListItem>
				<ListItem>Data yang diunggah bisa lebih dari satu foto.</ListItem>
				<ListItem>Data berukuran tidak lebih dari 3 MB.</ListItem>
				<ListItem>
					Setiap komponen wajib diunggah foto nota transaksi dan foto bukti
					realisasi
				</ListItem>
				<ListItem>
					Untuk Komponen 3 dan 4, minimal ada 3 foto bukti yang menunjukkan foto
					sebelum, selama proses renovasi, dan selesainya.
				</ListItem>
				<ListItem>
					Disarankan untuk mengunggah foto secara bertahap, 5 foto setiap simpan
					dan bisa diulang untuk mengunggah kembali.
				</ListItem>
				<ListItem>
					Link video dokumentasi bisa disertakan pada Fitur Tambah Link Video
				</ListItem>
			</OrderedList>
		</>
	);
};

export default ReportingStep;
