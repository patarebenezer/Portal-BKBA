import {
	Box,
	Card,
	Flex,
	HStack,
	Icon,
	Image,
	Spinner,
	Text,
	Wrap,
	WrapItem,
} from '@chakra-ui/react';
import React from 'react';
import { BsMailbox } from 'react-icons/bs';

import ImageMultiInput from '@/components/general/image_input/ImageMultiInput';
import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import ListImages from '@/components/safeguard/kotak-aduan/ListImages';

import { useGetKotakAduan } from '@/http/kotak-aduan/hooks/useGetKotakAduan';
import { usePostKotakAduan } from '@/http/kotak-aduan/hooks/usePostKotakAduan';
import { NextPageWithLayout } from '@/pages/page';

const KotakAduanPage: NextPageWithLayout = () => {
	const [kotakAduanImage, setKotakAduanImage] = React.useState<
		(Blob | MediaSource)[]
	>([]);
	const { data, isLoading } = useGetKotakAduan();
	const { mutateAsync: uploadKotakAduan, isLoading: submitPostLoading } =
		usePostKotakAduan();

	const handleSubmitKotakAduan = async (file: (Blob | File)[]) => {
		return await uploadKotakAduan({ file }).finally(() => {
			setKotakAduanImage([]);
		});
	};

	return (
		<Box as="section" bg="white" borderRadius={6}>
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
					<Icon as={BsMailbox} color="bkba.600" />
				</Flex>
				<Text>Bukti Dokumentasi Kotak Aduan</Text>
			</HStack>
			<Box px={{ base: 4, md: 8 }} py={{ base: 2, md: 4 }}>
				{isLoading ? (
					<Flex justifyContent="center" pb={10}>
						<Spinner />
					</Flex>
				) : (
					<>
						<Text fontSize="14px" fontWeight={700} lineHeight="20px" mb={2}>
							Foto Kotak Aduan Madrasah
						</Text>
						<ImageMultiInput
							placeholderText="Unggah Gambar"
							name="kotak-aduan"
							onChange={(value) => {
								if (value) {
									handleSubmitKotakAduan(value);
									setKotakAduanImage(value);
								}
							}}
						/>
						<Wrap spacing={4} py={2}>
							<ListImages images={data?.foto ?? []} />
							{kotakAduanImage.length > 0 &&
								kotakAduanImage?.map((item, index) => (
									<WrapItem key={Number(index)} mb={1}>
										<Card overflow="hidden" position="relative" w={120} h={120}>
											<Image
												boxSize="120px"
												borderRadius="md"
												objectFit="cover"
												opacity="40%"
												alt="sad"
												src={URL.createObjectURL(item)}
											/>
											{submitPostLoading && (
												<Spinner
													color="bkba.600"
													pos="absolute"
													thickness="4px"
													speed="0.65s"
													emptyColor="gray.200"
													size="lg"
													boxSize={8}
													zIndex={8}
													left={42}
													top={46}
												/>
											)}
										</Card>
									</WrapItem>
								))}
						</Wrap>
					</>
				)}
			</Box>
		</Box>
	);
};

KotakAduanPage.getLayout = (page) => {
	return (
		<MadrasahLayout pageTitle="Safeguard Kotak Aduan">{page}</MadrasahLayout>
	);
};
export default KotakAduanPage;
