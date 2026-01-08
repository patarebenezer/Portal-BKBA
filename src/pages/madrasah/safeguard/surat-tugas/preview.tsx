import {
	Alert,
	AlertIcon,
	Box,
	Button,
	Checkbox,
	Divider,
	Flex,
	HStack,
	Icon,
	Link,
	Spinner,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
	Text,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { AiOutlineArrowRight } from 'react-icons/ai';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { IoArrowBack } from 'react-icons/io5';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import TemplateKomitmenMadrasah from '@/components/safeguard/surat-tugas/TemplateKomitmenMadrasah';
import TemplateKomitmenPekerja from '@/components/safeguard/surat-tugas/TemplateKomitmenPekerja';
import TemplateSuratTugas from '@/components/safeguard/surat-tugas/TemplateSuratTugas';

import { useGetSuratTugas } from '@/http/surat-tugas/hooks/useGetSuratTugas';
import { usePutKomitmenSuratTugas } from '@/http/surat-tugas/hooks/usePutKomitmenSuratTugas';
import { NextPageWithLayout } from '@/pages/page';

const SuratTugasPreviewPage: NextPageWithLayout = () => {
	const [termCondition, setTermCondition] = React.useState<boolean>(false);
	const router = useRouter();

	const { data, isLoading } = useGetSuratTugas();
	const { mutate: updateKomitmen, isLoading: submitKomitmenLoading } =
		usePutKomitmenSuratTugas();

	const handleSubmitKomitmen = () => {
		return updateKomitmen(
			{ data: { setuju_komitmen: termCondition } },
			{
				onSuccess: () => {
					router.push('/madrasah/safeguard/surat-tugas');
				},
			}
		);
	};

	return (
		<Box bg="white" borderRadius={6}>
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
					<Icon as={HiOutlineDocumentText} color="bkba.600" />
				</Flex>
				<Text>Surat Tugas Pekerja Konstruksi</Text>
			</HStack>
			{isLoading ? (
				<Flex justifyContent="center" pt={10}>
					<Spinner />
				</Flex>
			) : (
				<Box
					mx={{ base: 4, md: 8 }}
					my={{ base: 2, md: 4 }}
					p={{ base: 2, md: 6 }}
					border="1px solid"
					borderColor="gray.200"
				>
					<Alert
						status="info"
						variant="left-accent"
						fontSize="13px"
						rounded="sm"
					>
						<AlertIcon />
						Periksa kembali data anda, jika sudah benar dan sesuai maka
						lanjutkan ke proses generate surat
					</Alert>

					<Flex my={3} gap={4} alignItems="center" bg="blackAlpha.800" p={3}>
						<Link
							textDecoration="none"
							href="/madrasah/safeguard/surat-tugas"
							as={NextLink}
						>
							<Button
								fontSize="13px"
								size="sm"
								leftIcon={<Icon as={IoArrowBack} fontSize={18} />}
							>
								Kembali
							</Button>
						</Link>
						<Text fontSize="13px" color="white" fontWeight={600}>
							Preview Surat Tugas & Komitmen Kode Etik Pekerjaan Swakelola
							Rehabilitasi Bantuan Kinerja atau Bantuan Afirmasi dari Proyek
							Madrasah Reform
						</Text>
					</Flex>
					<Tabs size="sm" variant="enclosed" colorScheme="green">
						<TabList>
							<Tab>Surat Tugas</Tab>
							<Tab>Komitmen Madrasah</Tab>
							<Tab>Komitmen Perorangan</Tab>
						</TabList>
						<TabPanels>
							<TabPanel>
								<TemplateSuratTugas suratTugasData={data} />
							</TabPanel>
							<TabPanel>
								<TemplateKomitmenMadrasah suratTugasData={data} />
							</TabPanel>
							<TabPanel>
								<TemplateKomitmenPekerja suratTugasData={data} />
							</TabPanel>
						</TabPanels>
					</Tabs>
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<Flex w="full" justify="space-between" pt={4}>
						<Checkbox
							colorScheme="green"
							onChange={(e) => setTermCondition(e.target.checked)}
						>
							<Text fontSize="13px">
								“Dengan Mengunduh Dokumen ini, Kami Siap untuk Menerapkan K4 dan
								Kode Etik Serta Menandatangani Dokumen Tersebut“
							</Text>
						</Checkbox>
						<Button
							bg="bkba.500"
							rightIcon={<Icon as={AiOutlineArrowRight} ml={2} />}
							color="white"
							type="submit"
							fontSize="13px"
							px={4}
							_hover={{ bg: 'transparant' }}
							isDisabled={!termCondition || submitKomitmenLoading}
							onClick={handleSubmitKomitmen}
						>
							Finalisasi & Generate Surat
						</Button>
					</Flex>
				</Box>
			)}
		</Box>
	);
};

SuratTugasPreviewPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Surat Tugas Preview">
			{page}
		</MadrasahLayout>
	);
};
export default SuratTugasPreviewPage;
