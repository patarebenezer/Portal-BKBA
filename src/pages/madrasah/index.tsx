import {
	Box,
	Button,
	Center,
	Flex,
	Icon,
	Image,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import React from 'react';
import {
	IoCheckmarkDoneCircleSharp,
	IoDocumentTextOutline,
	IoPrintOutline,
} from 'react-icons/io5';
import { MdKeyboardArrowRight } from 'react-icons/md';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import ReportingStep from '@/components/madrasah/ReportingStep';
import PopupDisclaimer from '@/components/popup/PopupDisclaimer';

import { getLaporanPDF } from '@/http/pemeriksa/fetch/getLaporanPDF';
import { useStatusPengadaan } from '@/http/pengadaan/hooks/useStatusPengadaan';
import { NextPageWithLayout } from '@/pages/page';
import { toCapitalize } from '@/util/convertText';

const MadrasahHomePage: NextPageWithLayout = () => {
	const { data: sessionData } = useSession();
	const { errorToast } = useClientToast();

	const router = useRouter();
	const nsm = sessionData?.user?.nsm ?? '';
	const { data: statusPengadaan, isLoading: isLoadingStatusPengadaan } =
		useStatusPengadaan({ nsm });
	const popupDisclosure = useDisclosure();

	const [isLoadingPdf, setIsLoadingPdf] = React.useState(false);

	const handleClickPelaporan = () => {
		if (statusPengadaan?.status_id === 0) {
			return popupDisclosure.onOpen();
		}
		return router.push('/madrasah/report');
	};

	const handleDownloadPdf = async () => {
		setIsLoadingPdf(true);
		const res = await getLaporanPDF({ params: { nsm } });
		try {
			if (res) {
				const tempLink = document.createElement('a');
				tempLink.href = res.url || '';
				tempLink.target = 'blank';
				tempLink.click();
			} else {
				errorToast({
					title: 'gagal',
					description: 'Cetak laporan gagal',
				});
			}
		} catch (error) {
			errorToast({
				title: 'gagal',
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				description: (error as any).message,
			});
		} finally {
			setIsLoadingPdf(false);
		}
	};

	return (
		<Box as="section" bg="white" borderRadius={6}>
			{isLoadingStatusPengadaan ? (
				<Center h="350px">
					<Spinner />
				</Center>
			) : (
				<Flex
					alignItems="center"
					direction="column"
					justifyContent="center"
					py="30px"
				>
					{statusPengadaan?.status_id === 3 ? (
						<>
							<Icon
								as={IoCheckmarkDoneCircleSharp}
								fontSize={34}
								color="bkba.600"
							/>
							<Text fontSize="24px" fontWeight={700} mt="24px">
								Pelaporan Berhasil !
							</Text>
							<Text
								color="gray.900"
								fontSize="13px"
								mt="24px"
								w="52%"
								textAlign="center"
							>
								Terimakasih atas kerjasamanya, Pelaporan Realisasi BKBA{' '}
								{sessionData?.user?.nama_sekolah}
								<br />
								Tahun Anggaran {sessionData?.user?.tahun_anggaran}{' '}
								<b>berhasil dikirim.</b>
							</Text>
							<Box>
								<Button
									mt="40px"
									type="submit"
									mx={2}
									value="Login"
									bg="bkba.600"
									color="white"
									borderRadius={6}
									_hover={{
										bg: 'bkba.700',
									}}
									fontSize="13px"
									fontWeight={500}
									gap={1}
									onClick={() => router.push('/madrasah/preview')}
								>
									Lihat Laporan
									<Icon as={IoDocumentTextOutline} fontSize={21} />
								</Button>

								<Button
									mt="40px"
									type="submit"
									mx={2}
									value="Login"
									bg="yellow.500"
									color="white"
									borderRadius={6}
									_hover={{
										bg: 'yellow.600',
									}}
									fontSize="13px"
									fontWeight={500}
									gap={1}
									onClick={handleDownloadPdf}
									isLoading={isLoadingPdf}
								>
									Cetak Laporan
									<Icon as={IoPrintOutline} fontSize={21} />
								</Button>
							</Box>
						</>
					) : (
						<>
							<Image src="/images/logo-welcome.png" alt="logo-welcome" />
							<Text fontSize="24px" fontWeight={700} mt="12px">
								Selamat Datang {sessionData?.user?.nama_sekolah}
							</Text>
							<Text
								color="gray.900"
								fontSize="13px"
								mt="12px"
								w="52%"
								textAlign="center"
							>
								Selamat datang di portal BKBA, anda terdaftar sebagai
								<b>
									{' '}
									Penerima Bantuan{' '}
									{toCapitalize(sessionData?.user?.jenis_bantuan)}
								</b>{' '}
								pada tahun anggaran <b>{sessionData?.user?.tahun_anggaran}.</b>
								<br />
								Klik tombol{' '}
								{statusPengadaan?.status_id === 2
									? 'Lanjutkan Pelaporan'
									: 'Mulai Pelaporan'}{' '}
								untuk{' '}
								{statusPengadaan?.status_id === 2 ? 'Melanjutkan' : 'Melakukan'}{' '}
								Pelaporan Realisasi BKBA.
							</Text>
							<ReportingStep />
							<Button
								mt="40px"
								type="submit"
								value="Login"
								bg="bkba.600"
								color="white"
								borderRadius={6}
								_hover={{
									bg: 'bkba.700',
								}}
								fontSize="13px"
								fontWeight={500}
								gap={1}
								onClick={handleClickPelaporan}
							>
								{statusPengadaan?.status_id === 2
									? 'Lanjutkan Pelaporan'
									: 'Mulai Pelaporan'}
								<Icon as={MdKeyboardArrowRight} fontSize={21} />
							</Button>
						</>
					)}
				</Flex>
			)}
			<PopupDisclaimer layoutDisclosure={popupDisclosure} />
		</Box>
	);
};

MadrasahHomePage.getLayout = (page) => {
	return <MadrasahLayout pageTitle="Madrasah">{page}</MadrasahLayout>;
};
export default MadrasahHomePage;
