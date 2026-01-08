import {
	Box,
	Button,
	Card,
	Flex,
	FormControl,
	FormErrorMessage,
	HStack,
	Icon,
	IconButton,
	Image,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	useDisclosure,
	UseDisclosureReturn,
	VStack,
	Wrap,
	WrapItem,
} from '@chakra-ui/react';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import Dropzone from 'react-dropzone';
import { Controller, useForm } from 'react-hook-form';
import { AiOutlinePicture } from 'react-icons/ai';
import { IoMdInformationCircleOutline } from 'react-icons/io';
import { IoTrashBin } from 'react-icons/io5';

import PopupDeleteButton from '@/components/popup/PopupDeleteButton';
import { ModeUpload } from '@/components/popup/PopupType';

import { usePostUploadBerkasRealisasi } from '@/http/berkas/hooks/usePostBerkasRealisasi';
import { usePostUploadBerkasSpj } from '@/http/berkas/hooks/usePostBerkasSpj';
import { useSyncErkam } from '@/http/pengadaan/hooks/useSyncErkam';

import { Berkas } from '@/types/pengadaan/pengadaan-sync';

export enum ModePopup {
	ADD = 'ADD',
	EDIT = 'EDIT',
	VIEW = 'VIEW',
}

export interface PopupBerkasUploadProps {
	layoutDisclosure: UseDisclosureReturn;
	berkas: Array<Berkas>;
	modePopup: ModePopup;
	modeUpload: ModeUpload;
	komponen_id: number;
	title: string;
}

export const PopupBerkasUpload: React.FC<PopupBerkasUploadProps> = ({
	layoutDisclosure,
	berkas,
	modePopup,
	modeUpload,
	komponen_id,
	title,
}) => {
	const {
		watch,
		control,
		handleSubmit,
		formState: { isSubmitting },
		reset,
		resetField,
	} = useForm<{ files: File[] }>({ defaultValues: { files: [] } });

	const [listCurrentBerkas, setListCurrentBerkas] = React.useState<
		Array<Berkas>
	>([...berkas]);

	const { data: sessionData } = useSession();
	const nsm = sessionData?.user?.nsm ?? '';
	const [berkasId, setBerkasId] = React.useState<number>(0);
	const { refetch } = useSyncErkam({ nsm });
	const deleteButtonDisclosure = useDisclosure();

	React.useEffect(() => {
		setListCurrentBerkas([...berkas]);
		reset({ files: [] });
		resetField('files');
	}, [berkas, reset, resetField]);

	const { mutateAsync: sendUploadBerkasRealisasi } =
		usePostUploadBerkasRealisasi();

	const { mutateAsync: sendUploadBerkasSpj } = usePostUploadBerkasSpj();

	const formSubmit = handleSubmit(async ({ files }) => {
		if (isSpj) {
			return await sendUploadBerkasSpj(
				{
					data: { nsm, komponen_id, files },
				},
				{
					onSuccess: async () => {
						refetch();
						layoutDisclosure.onClose?.();
					},
				}
			);
		} else {
			return sendUploadBerkasRealisasi(
				{
					data: { nsm, komponen_id, files },
				},
				{
					onSuccess: async () => {
						refetch();
						layoutDisclosure.onClose?.();
					},
				}
			);
		}
	});

	const handleModalDelete = (berkas_id: number) => {
		setBerkasId(berkas_id);
		deleteButtonDisclosure.onOpen();
	};

	const filesValue = watch('files');

	const previewImage = filesValue?.map((it) => {
		return {
			image: URL.createObjectURL(it),
			status: false,
		};
	});

	const accept = {
		'image/*': [],
	};

	const isSpj = modeUpload === ModeUpload.SPJ;

	const hasFiles = () => {
		if (!isSpj) {
			if (
				!listCurrentBerkas.length &&
				(komponen_id === 3 || komponen_id === 4)
			) {
				return filesValue.length > 2;
			}
			if (
				listCurrentBerkas.length &&
				listCurrentBerkas.length < 2 &&
				(komponen_id === 3 || komponen_id === 4)
			) {
				return filesValue.length > 1;
			}
		}
		return filesValue.length > 0;
	};

	const maxSize = 4194304;
	return (
		<>
			<Modal
				isOpen={layoutDisclosure.isOpen}
				onClose={() => {
					reset({ files: [] });
					layoutDisclosure.onClose();
				}}
				size="xl"
				scrollBehavior="inside"
			>
				<ModalOverlay />
				<ModalContent>
					<ModalHeader py={0} pt={4}>
						{modePopup === ModePopup.ADD && (
							<>
								<Text fontSize="14px">
									Unggah Bukti Foto {title} <b>Komponen {komponen_id}</b>
								</Text>
								{(komponen_id === 3 || komponen_id === 4) &&
									modeUpload === ModeUpload.REALISASI && (
										<HStack spacing={1}>
											<Icon
												as={IoMdInformationCircleOutline}
												color="red"
												fontSize={14}
											/>
											<Text fontSize="12px" fontWeight={400} color="red">
												Harus unggah minimal 3 foto : Sebelum Rehab, Proses
												Rehab, Setelah Rehab.
											</Text>
										</HStack>
									)}
							</>
						)}
						{modePopup === ModePopup.EDIT && (
							<>
								<Text fontSize="14px">
									Tambah Bukti Foto {title} <b>Komponen {komponen_id}</b>
								</Text>
								{(komponen_id === 3 || komponen_id === 4) &&
									modeUpload === ModeUpload.REALISASI && (
										<HStack spacing={1}>
											<Icon
												as={IoMdInformationCircleOutline}
												color="red"
												fontSize={14}
											/>
											<Text fontSize="12px" fontWeight={400} color="red">
												Harus unggah minimal 3 foto : Sebelum Rehab, Proses
												Rehab, Setelah Rehab.
											</Text>
										</HStack>
									)}
							</>
						)}
						{modePopup === ModePopup.VIEW && (
							<Text fontSize="14px">
								Semua Foto {title} <b>Komponen {komponen_id}</b>
							</Text>
						)}
					</ModalHeader>
					<ModalCloseButton />
					<ModalBody>
						<Box w="full">
							<form
								onSubmit={(e) => {
									e.preventDefault();
									e.stopPropagation();

									formSubmit(e);
								}}
								id="evaluasi-form"
							>
								{[ModePopup.ADD, ModePopup.EDIT].includes(modePopup) && (
									<Controller
										name="files"
										control={control}
										rules={{
											required: 'Berkas harus diunggah',
										}}
										render={({ field, fieldState: { error } }) => {
											return (
												<Dropzone
													accept={accept}
													maxSize={maxSize}
													onDrop={(acceptedFiles) => {
														field.onChange(filesValue.concat(acceptedFiles));
													}}
												>
													{({
														getInputProps,
														getRootProps,
														fileRejections,
													}) => {
														const fileRejectionItems = fileRejections.map(
															({ file, errors }) => (
																<div key={file.name}>
																	{file.name}
																	<div>
																		{errors.map((e) => (
																			<div key={e.code}>
																				{e.message.includes('larger')
																					? 'Ukuran file terlalu besar'
																					: 'ekstensi file belum sesuai'}
																			</div>
																		))}
																	</div>
																</div>
															)
														);
														return (
															<FormControl
																isInvalid={
																	!!error?.message || !!fileRejections.length
																}
															>
																<Flex
																	flexDirection="column"
																	alignItems="center"
																	p="2"
																	my="4"
																	border="1px"
																	borderColor={
																		error?.message ? 'red.900' : 'gray.200'
																	}
																	borderRadius="6px"
																	cursor="pointer"
																	_hover={{
																		borderColor: 'green.500',
																		borderStyle: 'dashed',
																	}}
																	{...getRootProps()}
																>
																	<input
																		{...getInputProps({
																			id: 'files',
																		})}
																	/>
																	<Flex
																		flexDirection="column"
																		alignItems="center"
																		mb="2"
																		py={100}
																	>
																		<Icon
																			as={AiOutlinePicture}
																			w="57px"
																			h="auto"
																			color="gray.200"
																		/>
																		<Flex gap={1}>
																			<Text color="bkba.500" fontWeight="bold">
																				Unggah file
																			</Text>
																			<Text color="gray.500" fontWeight="bold">
																				atau
																			</Text>
																			<Text
																				color="gray.500"
																				fontStyle="italic"
																				fontWeight="bold"
																			>
																				drag and drop
																			</Text>
																		</Flex>
																		<Text
																			color="gray.500"
																			fontWeight={400}
																			fontSize="12px"
																		>
																			PNG, JPG, JPEG up to 3 MB
																		</Text>
																	</Flex>
																</Flex>
																{ModePopup.ADD && (
																	<Wrap>
																		{listCurrentBerkas.map((it) => {
																			return (
																				<WrapItem key={it.id}>
																					<Card
																						overflow="hidden"
																						variant="outline"
																						w={120}
																						h={120}
																						position="relative"
																					>
																						<Image
																							objectFit="cover"
																							maxW={{
																								base: '100%',
																								sm: '200px',
																							}}
																							src={it.file}
																							fallbackSrc={it.file}
																							alt={it.name}
																						/>
																						<IconButton
																							position="absolute"
																							zIndex={99}
																							outline="none"
																							right={0}
																							color="white"
																							background="transparent"
																							_hover={{ bg: 'transparent' }}
																							aria-label="Menu"
																							onClick={() =>
																								handleModalDelete(it.id)
																							}
																							icon={
																								<Icon
																									as={IoTrashBin}
																									color="red.500"
																								/>
																							}
																						/>
																					</Card>
																				</WrapItem>
																			);
																		})}
																	</Wrap>
																)}
																<Wrap>
																	{previewImage.map((it, index) => (
																		<WrapItem
																			key={Number(index)}
																			w="120px"
																			h="120px"
																		>
																			<Card
																				overflow="hidden"
																				variant="outline"
																				w={120}
																				h={120}
																				position="relative"
																			>
																				<Image
																					src={it.image}
																					alt={it.image}
																					fallbackSrc={it.image}
																				/>
																				<IconButton
																					onClick={() => {
																						field.onChange(
																							filesValue.filter(
																								(_, index2) => index !== index2
																							)
																						);
																					}}
																					position="absolute"
																					zIndex={99}
																					outline="none"
																					right={0}
																					color="white"
																					background="transparent"
																					_hover={{ bg: 'transparent' }}
																					aria-label="Menu"
																					icon={
																						<Icon
																							as={IoTrashBin}
																							color="red.500"
																						/>
																					}
																				/>
																			</Card>
																		</WrapItem>
																	))}
																</Wrap>
																<FormErrorMessage
																	borderRadius="md"
																	bg="red.100"
																	color="red"
																	p={2}
																	my={2}
																	fontSize="md"
																>
																	<VStack>
																		{error?.message || fileRejectionItems}
																	</VStack>
																</FormErrorMessage>
																<Flex>
																	<Button
																		type="submit"
																		isLoading={isSubmitting}
																		disabled={!hasFiles()}
																		w="full"
																		_hover={{
																			bg: 'bkba.700',
																		}}
																		background={!hasFiles() ? 'gray' : 'green'}
																		color="white"
																	>
																		Simpan
																	</Button>
																</Flex>
															</FormControl>
														);
													}}
												</Dropzone>
											);
										}}
									/>
								)}
							</form>
						</Box>
						{modePopup === ModePopup.VIEW && (
							<Wrap>
								{listCurrentBerkas.map((it) => {
									return (
										<WrapItem key={it.id}>
											<Card
												overflow="hidden"
												variant="outline"
												w={120}
												h={120}
												position="relative"
											>
												<Image
													objectFit="cover"
													maxW={{ base: '100%', sm: '200px' }}
													src={it.file}
													fallbackSrc={it.file}
													alt={it.name}
												/>
												<IconButton
													position="absolute"
													zIndex={99}
													outline="none"
													right={0}
													color="white"
													background="transparent"
													_hover={{ bg: 'transparent' }}
													aria-label="Menu"
													onClick={() => handleModalDelete(it.id)}
													icon={<Icon as={IoTrashBin} color="red.500" />}
												/>
											</Card>
										</WrapItem>
									);
								})}
							</Wrap>
						)}
					</ModalBody>
				</ModalContent>
			</Modal>
			<PopupDeleteButton
				berkasId={berkasId}
				modeDelete={modeUpload}
				onDeleteSuccess={(deletedBerkasId) => {
					setListCurrentBerkas(
						listCurrentBerkas.filter((it) => it.id !== deletedBerkasId)
					);
					refetch();
				}}
				layoutDisclosure={deleteButtonDisclosure}
			/>
		</>
	);
};
