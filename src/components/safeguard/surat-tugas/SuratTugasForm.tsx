import {
	Box,
	Button,
	Divider,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Grid,
	GridItem,
	HStack,
	Icon,
	Input,
	Text,
	Textarea,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { AiOutlineArrowRight, AiOutlinePlus } from 'react-icons/ai';
import { BsTrash } from 'react-icons/bs';
import * as z from 'zod';

import DatePicker from '@/components/general/date_picker/DatePicker';

import { useDeletePekerja } from '@/http/surat-tugas/hooks/useDeletePekerja';
import { usePostSuratTugas } from '@/http/surat-tugas/hooks/usePostSuratTugas';
import { dateFromString } from '@/util/date';

import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export interface SuratTugasProps {
	suratTugasData: SuratTugas;
}

const schema = z
	.object({
		nomor_surat: z.string().min(1, { message: 'Nomor surat wajib diisi' }),
		kepala_madrasah: z
			.string()
			.min(1, { message: 'Nama kepala sekolah wajib diisi' }),
		nip_kepala_madrasah: z
			.string()
			.min(1, { message: 'NIP kepala sekolah wajib diisi' }),
		tgl_awal: z
			.string()
			.min(1, { message: 'Tanggal mulai pelaksanaan wajib diisi' }),
		tgl_akhir: z
			.string()
			.min(1, { message: 'Tanggal selesai pelaksanaan wajib diisi' }),
		pekerja: z
			.array(
				z.object({
					id: z.string().optional(),
					nama: z.string().min(1, { message: 'Nama pekerja wajib diisi' }),
					alamat: z.string().min(1, { message: 'Alamat pekerja wajib diisi' }),
					no_hp: z
						.string()
						.min(1, { message: 'masukkan nomor HP' })
						.regex(/^08[1-9]\d{6,10}$/, {
							message: 'Nomor hp tidak valid',
						}),
				})
			)
			.min(1, { message: 'Daftar pekerja wajib diisi' }),
	})
	.refine((data) => data.tgl_awal < data.tgl_akhir, {
		message:
			'Tanggal selesai pelaksanaan harus setelah tanggal mulai pelaksanaan',
		path: ['tgl_akhir'],
	});

type SuratTugasFormType = z.infer<typeof schema>;

const SuratTugasForm: React.FC<SuratTugasProps> = ({ suratTugasData }) => {
	const router = useRouter();
	const { data: sessionData } = useSession();

	const { mutate: deletePekerja } = useDeletePekerja();
	const { mutate: submitSuratTugas, isLoading: submitSuratTugasLoading } =
		usePostSuratTugas();

	const getDefaultValues = () => {
		return {
			kepala_madrasah: sessionData?.user?.kepala_sekolah,
			nip_kepala_madrasah: sessionData?.user?.nip_kepala_sekolah,
			nomor_surat: suratTugasData?.nomor_surat ?? '',
			tgl_awal: suratTugasData?.tgl_awal ?? '',
			tgl_akhir: suratTugasData?.tgl_akhir ?? '',
			pekerja: suratTugasData?.pekerja_konstruksi ?? [],
		};
	};

	const {
		register,
		handleSubmit,
		control,
		getValues,
		formState: { errors },
	} = useForm<SuratTugasFormType>({
		resolver: zodResolver(schema),
		defaultValues: getDefaultValues(),
	});

	const { fields, append, remove } = useFieldArray({
		name: 'pekerja',
		control,
	});

	const handleDeletePekerja = (index: number) => {
		const id_pekerja = getValues().pekerja[index].id;
		if (id_pekerja) {
			deletePekerja({ params: { id_pekerja } });
			remove(index);
		} else {
			remove(index);
		}
	};

	const formSubmit = handleSubmit(
		(data) => {
			submitSuratTugas(
				{
					data,
				},
				{
					onSuccess: async () => {
						router.push('/madrasah/safeguard/surat-tugas/preview');
					},
				}
			);
		},
		(error) => {
			console.error('form error', error);
		}
	);

	return (
		<Box
			mx={{ base: 4, md: 8 }}
			my={{ base: 2, md: 4 }}
			p={{ base: 2, md: 6 }}
			border="1px solid"
			borderColor="gray.200"
		>
			<Box fontSize="13px" bg="gray.100" p={4} textAlign="center">
				Silahkan mengisi data berikut untuk men-generate surat tugas pekerja,
				komitmen madrasah dan komitmen perorangan pada kode etik
			</Box>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={Boolean(errors.nomor_surat)}>
						<Grid templateColumns="repeat(3, 1fr)" alignItems="center">
							<GridItem>
								<FormLabel
									htmlFor="nomor_surat"
									fontSize="13px"
									fontWeight="semibold"
								>
									Nomor Surat dari Madrasah
								</FormLabel>
							</GridItem>
							<GridItem colSpan={2}>
								<Input
									type="text"
									_focusVisible={{
										outline: 'none',
									}}
									{...register('nomor_surat')}
									autoComplete="off"
									fontSize="sm"
									placeholder="Nomor surat dari madrasah"
								/>
								<FormErrorMessage>
									{errors?.nomor_surat?.message}
								</FormErrorMessage>
							</GridItem>
						</Grid>
					</FormControl>

					<FormControl isInvalid={!!errors.tgl_awal || !!errors.tgl_akhir}>
						<Grid templateColumns="repeat(3, 1fr)" alignItems="center">
							<GridItem>
								<FormLabel
									htmlFor="tgl_awal"
									fontWeight="semibold"
									fontSize="13px"
								>
									Tanggal Pelaksanaan Pekerjaan Konstruksi
								</FormLabel>
							</GridItem>
							<GridItem colSpan={2}>
								<HStack>
									<Controller
										name="tgl_awal"
										control={control}
										render={({ field }) => (
											<Flex display="column" w="full">
												<DatePicker
													name={field.name}
													placeholder="Pilih tanggal mulai pelaksanaan"
													selectedDate={
														field.value ? dateFromString(field.value) : null
													}
													onChange={(value) =>
														field.onChange(format(value, 'yyyy-MM-dd'))
													}
												/>
												<FormErrorMessage>
													{errors?.tgl_awal?.message}
												</FormErrorMessage>
											</Flex>
										)}
									/>
									<Box
										h="24px"
										px="2"
										display="flex"
										alignItems={['center', 'start']}
									>
										<Text>s.d</Text>
									</Box>
									<Controller
										name="tgl_akhir"
										control={control}
										render={({ field }) => (
											<Flex display="column" w="full">
												<DatePicker
													name={field.name}
													placeholder="Pilih tanggal selesai pelaksanaan"
													selectedDate={
														field.value ? dateFromString(field.value) : null
													}
													onChange={(value) =>
														field.onChange(format(value, 'yyyy-MM-dd'))
													}
												/>
												<FormErrorMessage>
													{errors?.tgl_akhir?.message}
												</FormErrorMessage>
											</Flex>
										)}
									/>
								</HStack>
							</GridItem>
						</Grid>
					</FormControl>

					<FormControl isInvalid={Boolean(errors.kepala_madrasah)}>
						<Grid templateColumns="repeat(3, 1fr)">
							<GridItem>
								<FormLabel
									htmlFor="kepala_madrasah"
									fontSize="13px"
									fontWeight="semibold"
								>
									Nama Kepala Madrasah
								</FormLabel>
							</GridItem>
							<GridItem colSpan={2}>
								<Input
									type="text"
									_focusVisible={{
										outline: 'none',
									}}
									{...register('kepala_madrasah')}
									autoComplete="off"
									fontSize="sm"
									placeholder="Masukkan nama kepala madrasah"
								/>
								<FormErrorMessage>
									{errors?.kepala_madrasah?.message}
								</FormErrorMessage>
							</GridItem>
						</Grid>
					</FormControl>

					<FormControl isInvalid={Boolean(errors.nip_kepala_madrasah)}>
						<Grid templateColumns="repeat(3, 1fr)">
							<GridItem>
								<FormLabel
									htmlFor="nip_kepala_madrasah"
									fontSize="13px"
									fontWeight="semibold"
								>
									NIP Kepala Madrasah
								</FormLabel>
							</GridItem>
							<GridItem colSpan={2}>
								<Input
									type="text"
									_focusVisible={{
										outline: 'none',
									}}
									{...register('nip_kepala_madrasah')}
									autoComplete="off"
									fontSize="sm"
									placeholder="Masukkan NIP kepala madrasah"
								/>
								<FormErrorMessage>
									{errors?.nip_kepala_madrasah?.message}
								</FormErrorMessage>
							</GridItem>
						</Grid>
					</FormControl>
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<Box w="full" py={2}>
						<Text fontSize="13px" fontWeight={600} my={2}>
							Data Pekerja
						</Text>
						<Grid
							gap={12}
							gridTemplateColumns="1fr 1fr 1fr"
							background="bkba.600"
							p="2"
							color="white"
							fontWeight={500}
							textAlign="center"
							fontSize="sm"
						>
							<GridItem>Nama Pekerja</GridItem>
							<GridItem>Alamat Domisili</GridItem>
							<GridItem>Nomor Handphone</GridItem>
						</Grid>
						<FormControl isInvalid={Boolean(errors.pekerja) && !fields.length}>
							<FormErrorMessage>{errors?.pekerja?.message}</FormErrorMessage>
							<VStack alignItems="stretch" spacing="4" fontSize="13px">
								{fields.map((field, index) => {
									const errorForField = errors?.pekerja?.[index];
									return (
										<Grid
											gap={12}
											key={index}
											gridTemplateColumns="1fr 1fr 1fr"
											bg={index % 2 === 0 ? 'gray.100' : 'white'}
											p="2"
										>
											<GridItem>
												<Input
													type="text"
													id="nama"
													fontSize="13px"
													_focusVisible={{
														outline: 'none',
													}}
													autoComplete="off"
													defaultValue={field.nama}
													{...register(`pekerja.${index}.nama`)}
													placeholder="Masukkan nama pekerja"
													bg="white"
												/>
												<Text color="red.500">
													{errorForField?.nama?.message}
												</Text>
											</GridItem>
											<GridItem>
												<Textarea
													id="alamat"
													fontSize="13px"
													placeholder="Masukkan alamat pekerja"
													bg="white"
													{...register(`pekerja.${index}.alamat`)}
												/>
												<Text color="red.500">
													{errorForField?.alamat?.message}
												</Text>
											</GridItem>
											<GridItem>
												<HStack>
													<Input
														type="text"
														fontSize="13px"
														_focusVisible={{
															outline: 'none',
														}}
														autoComplete="off"
														defaultValue={field.no_hp}
														{...register(`pekerja.${index}.no_hp`)}
														placeholder="Masukkan nomor handphone pekerja"
														p={2}
														bg="white"
													/>
													<Button
														bg="white"
														border="1px solid"
														borderColor="gray.300"
														fontSize="sm"
														onClick={() => handleDeletePekerja(index)}
													>
														<Icon
															as={BsTrash}
															fontSize="13px"
															color="red.500"
														/>
													</Button>
												</HStack>
												<Text color="red.500">
													{errorForField?.no_hp?.message}
												</Text>
											</GridItem>
										</Grid>
									);
								})}
							</VStack>
						</FormControl>
						<Flex w="full" justify="flex-end" pt={4}>
							<Button
								fontSize="13px"
								leftIcon={<Icon as={AiOutlinePlus} mr={2} />}
								onClick={() =>
									append({
										id: '',
										nama: '',
										alamat: '',
										no_hp: '',
									})
								}
							>
								Tambah Pekerja
							</Button>
						</Flex>
					</Box>

					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<Flex w="full" justify="flex-end" pt={2}>
						<Button
							bg="bkba.500"
							rightIcon={<Icon as={AiOutlineArrowRight} ml={2} />}
							color="white"
							type="submit"
							fontSize="13px"
							px={4}
							_hover={{ bg: 'transparant' }}
							isDisabled={submitSuratTugasLoading}
						>
							Simpan & Lanjutkan
						</Button>
					</Flex>
				</VStack>
			</form>
		</Box>
	);
};

export default SuratTugasForm;
