import {
	Button,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Radio,
	RadioGroup,
	Select,
	Stack,
	Text,
	Textarea,
	UseDisclosureReturn,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import DatePicker from '@/components/general/date_picker/DatePicker';

import { usePostKecelakaanKerja } from '@/http/kecelakaan-kerja/hooks/usePostKecelakaanKerja';
import { usePutKecelakaanKerja } from '@/http/kecelakaan-kerja/hooks/usePutKecelakaanKerja';
import { dateFromString } from '@/util/date';

import {
	KecelakaanCategory,
	KecelakaanKerja,
} from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';

export interface KecelakaanKerjaFormProps {
	layoutDisclosure: UseDisclosureReturn;
	kecelakaanKerjaItem?: KecelakaanKerja;
}

const schema = z.object({
	kategori: z.string().min(1, { message: 'Kategori wajib diisi' }),
	waktu_kejadian: z.string().min(1, { message: 'Waktu kejadian wajib diisi' }),
	kejadian: z.string().min(1, { message: 'Uraian kejadian wajib diisi' }),
	is_hari_kerja: z
		.string()
		.min(1, { message: 'Hari kerja hilang wajib diisi' }),
	tindak_lanjut: z.string().min(1, { message: 'Tindak lanjut wajib diisi' }),
});

type KecelakaanKerjaFormType = z.infer<typeof schema>;

const getDefaultValues = (kecelakaanKerjaItem?: KecelakaanKerja) => {
	return {
		kategori: kecelakaanKerjaItem?.kategori ?? '',
		waktu_kejadian: kecelakaanKerjaItem?.waktu_kejadian ?? '',
		kejadian: kecelakaanKerjaItem?.kejadian ?? '',
		is_hari_kerja: kecelakaanKerjaItem?.is_hari_kerja ?? '',
		tindak_lanjut: kecelakaanKerjaItem?.tindak_lanjut ?? '',
	};
};

/**
 * Form input kecelakaan kerja
 * @date 14/06/2023 - 11:52:47
 *
 * @param {{ layoutDisclosure: any; kecelakaanKerjaItem: any; }} {
	layoutDisclosure,
	kecelakaanKerjaItem,
}
 * @returns {*}
 */
const KecelakaanKerjaForm: React.FC<KecelakaanKerjaFormProps> = ({
	layoutDisclosure,
	kecelakaanKerjaItem,
}) => {
	const { mutate: postKecelakaanKerja, isLoading: submitPostLoading } =
		usePostKecelakaanKerja();
	const { mutate: putKecelakaanKerja, isLoading: submitPutLoading } =
		usePutKecelakaanKerja();

	const {
		register,
		handleSubmit,
		reset,
		control,
		formState: { errors },
	} = useForm<KecelakaanKerjaFormType>({
		resolver: zodResolver(schema),
		defaultValues: getDefaultValues(kecelakaanKerjaItem),
	});

	const formSubmit = handleSubmit((data) => {
		let dataToSend = {
			...data,
		};
		if (kecelakaanKerjaItem) {
			dataToSend = Object.assign(dataToSend, { id: kecelakaanKerjaItem.id });
			return putKecelakaanKerja(dataToSend, {
				onSuccess: () => {
					layoutDisclosure.onClose?.();
				},
			});
		} else {
			return postKecelakaanKerja(dataToSend, {
				onSuccess: () => {
					layoutDisclosure.onClose?.();
				},
			});
		}
	});

	React.useEffect(() => {
		reset(getDefaultValues(kecelakaanKerjaItem));
	}, [reset, layoutDisclosure, kecelakaanKerjaItem]);

	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="3xl"
		>
			<ModalOverlay />
			<ModalContent>
				<form onSubmit={formSubmit}>
					<ModalHeader borderBottom="1px solid" borderColor="gray.200">
						<Text fontSize="md">
							{kecelakaanKerjaItem ? 'Ubah' : 'Tambah'} Form Kecelakaan Kerja
						</Text>
					</ModalHeader>
					<ModalCloseButton />
					<ModalBody>
						<VStack my={2} spacing={4} w="full">
							<FormControl
								flexDir="row"
								display="flex"
								isInvalid={!!errors.kategori}
							>
								<FormLabel
									w="32%"
									htmlFor="kategori"
									fontSize="13px"
									fontWeight={500}
									mb={0}
									alignSelf="center"
								>
									Kategori kecelakaan
								</FormLabel>
								<Flex flexDir="column" w="full">
									<Select
										_focusVisible={{
											outline: 'none',
										}}
										{...register('kategori')}
										autoComplete="off"
										borderColor="gray.300"
										placeholder="Pilih kategori kecelakaan"
										fontSize="13px"
									>
										{KecelakaanCategory?.map((category) => (
											<option key={category.value} value={category.value}>
												{category.name}
											</option>
										))}
									</Select>
									<FormErrorMessage>
										{errors?.kategori?.message}
									</FormErrorMessage>
								</Flex>
							</FormControl>
							<FormControl
								flexDir="row"
								display="flex"
								isInvalid={!!errors.waktu_kejadian}
							>
								<FormLabel
									htmlFor="waktu_kejadian"
									fontSize="13px"
									fontWeight={500}
									w="32%"
									alignSelf="center"
								>
									Waktu Kejadian
								</FormLabel>
								<Controller
									name="waktu_kejadian"
									control={control}
									render={({ field }) => {
										return (
											<Flex flexDir="column" w="full">
												<DatePicker
													dateFormat="d MMMM yyyy, HH:mm"
													placeholder="Pilih tanggal waktu kejadian"
													fontSize="13px"
													showTime={true}
													selectedDate={
														field.value ? dateFromString(field.value) : null
													}
													onChange={(value) =>
														field.onChange(format(value, 'yyyy-MM-dd HH:mm'))
													}
													name={field.name}
												/>
												<FormErrorMessage>
													{errors?.waktu_kejadian?.message}
												</FormErrorMessage>
											</Flex>
										);
									}}
								/>
							</FormControl>
							<FormControl
								flexDir="row"
								display="flex"
								isInvalid={!!errors.kejadian}
							>
								<FormLabel
									w="32%"
									htmlFor="kejadian"
									fontSize="13px"
									fontWeight={500}
									mb={0}
								>
									Uraian Kejadian
									<br />
									<Text as="i" fontSize="xs" fontWeight={300}>
										Deskripsi kecelakaan, penyebab, dampak, lokasi, identitas
										korban
									</Text>
								</FormLabel>
								<Flex flexDir="column" w="full">
									<Textarea
										id="alamat"
										fontSize="13px"
										placeholder="Masukkan alamat pekerja"
										bg="white"
										rows={7}
										{...register('kejadian')}
									/>
									<FormErrorMessage>
										{errors?.kejadian?.message}
									</FormErrorMessage>
								</Flex>
							</FormControl>
							<FormControl
								flexDir="row"
								display="flex"
								isInvalid={!!errors.is_hari_kerja}
							>
								<FormLabel
									htmlFor="is_hari_kerja"
									fontSize="13px"
									fontWeight={500}
									w="32%"
								>
									Hari Kerja Hilang
								</FormLabel>
								<Controller
									name="is_hari_kerja"
									control={control}
									render={({ field }) => (
										<Flex flexDir="column" w="full">
											<RadioGroup m={0} {...field}>
												<Stack direction="row">
													<Radio size="sm" value="ya" colorScheme="green">
														Ya
													</Radio>
													<Radio size="sm" value="tidak" colorScheme="green">
														Tidak
													</Radio>
												</Stack>
											</RadioGroup>
											<FormErrorMessage>
												{errors?.is_hari_kerja?.message}
											</FormErrorMessage>
										</Flex>
									)}
								/>
							</FormControl>
							<FormControl
								flexDir="row"
								display="flex"
								isInvalid={!!errors.tindak_lanjut}
							>
								<FormLabel
									w="32%"
									htmlFor="tindak_lanjut"
									fontSize="13px"
									fontWeight={500}
									mb={0}
								>
									Tindakan korektif dan tindak lanjut
									<br />
									<Text as="i" fontSize="xs" fontWeight={300}>
										Contoh tindak lanjut : Membawa korban ke Puskesmas/Rumah
										sakit, Melengkapi APD, Penggantian tenaga kerja, dsb
									</Text>
								</FormLabel>
								<Flex flexDir="column" w="full">
									<Textarea
										id="alamat"
										fontSize="13px"
										placeholder="Masukkan alamat pekerja"
										bg="white"
										rows={7}
										{...register('tindak_lanjut')}
									/>
									<FormErrorMessage>
										{errors?.tindak_lanjut?.message}
									</FormErrorMessage>
								</Flex>
							</FormControl>
						</VStack>
					</ModalBody>
					<ModalFooter
						borderTop="1px solid"
						borderColor="gray.200"
						bg="gray.50"
					>
						<Flex w="full" justify="flex-end" gap={3}>
							<Button
								bg="white"
								border="1px solid"
								borderColor="gray.300"
								fontWeight="normal"
								px={8}
								_hover={{ bg: 'transparant' }}
								onClick={layoutDisclosure.onClose}
							>
								Batal
							</Button>
							<Button
								bg="bkba.600"
								color="white"
								type="submit"
								fontWeight="normal"
								px={6}
								_hover={{ bg: 'transparant' }}
								isDisabled={submitPostLoading || submitPutLoading}
							>
								Simpan
							</Button>
						</Flex>
					</ModalFooter>
				</form>
			</ModalContent>
		</Modal>
	);
};

export default KecelakaanKerjaForm;
