import {
	Box,
	Divider,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	Input,
	Radio,
	RadioGroup,
	Stack,
	Text,
	Textarea,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useRouter } from 'next/router';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import DatePicker from '@/components/general/date_picker/DatePicker';
import FormFooter from '@/components/safeguard/aduan/aduan-form/FormFooter';

import { usePostAduan } from '@/http/aduan/hooks/usePostAduan';
import { usePutAduan } from '@/http/aduan/hooks/usePutAduan';
import { dateFromString } from '@/util/date';
import { deleteCookies, getCookies, setCookies } from '@/util/formCookies';
import { getFileFromLocalStorage } from '@/util/getFile';

import { Aduan, undesirableProperties } from '@/types/safeguard/aduan/aduan';
export interface RelevantFormProps {
	aduanItem?: Aduan;
}

const schema = z.object({
	deskripsi_aduan: z.string().optional(),
	nomor_pengaduan: z.string().optional(),
	nama_petugas: z.string().optional(),
	nama_pengadu: z.string().optional(),
	pekerjaan_pengadu: z.string().optional(),
	nomor_hp_pengadu: z.string().optional(),
	alamat_pengadu: z.string().optional(),
	pekerjaan_petugas: z.string().min(1, { message: 'Pekerjaan wajib diisi' }),
	alamat_petugas: z.string().min(1, { message: 'Alamat wajib diisi' }),
	tgl_verifikasi_penyelesaian: z
		.string()
		.min(1, { message: 'Tanggal verifikasi penyelesaian wajib diisi' }),

	nomor_hp_petugas: z
		.string()
		.min(1, { message: 'Nomor HP wajib diisi' })
		.regex(/^08[1-9]\d{6,10}$/, {
			message: 'Nomor hp tidak valid',
		}),
	respon_aduan: z.string().min(1, { message: 'Respon pengaduan wajib diisi' }),
	is_pengadu_menerima: z
		.string()
		.min(1, { message: 'Kesesuaian pengaduan wajib diisi' }),
});

type RelevantFormType = z.infer<typeof schema>;

const useGetDefaultValues = (aduanItem?: Aduan) => {
	return {
		nama_pengadu: aduanItem?.nama_pengadu ?? '',
		nomor_pengaduan: aduanItem?.nomor_pengaduan ?? '',
		pekerjaan_pengadu: aduanItem?.pekerjaan_pengadu ?? '',
		nomor_hp_pengadu: aduanItem?.nomor_hp_pengadu ?? '',
		alamat_pengadu: aduanItem?.alamat_pengadu ?? '',
		nama_petugas: aduanItem?.nama_petugas ?? '',
		pekerjaan_petugas: aduanItem?.pekerjaan_petugas ?? '',
		alamat_petugas: aduanItem?.alamat_petugas ?? '',
		nomor_hp_petugas: aduanItem?.nomor_hp_petugas ?? '',
		deskripsi_aduan: aduanItem?.deskripsi_aduan ?? '',
		respon_aduan: aduanItem?.respon_aduan ?? '',
		is_pengadu_menerima: aduanItem?.is_pengadu_menerima?.toString() ?? '',
		tgl_verifikasi_penyelesaian: aduanItem?.tgl_verifikasi_penyelesaian ?? '',
	};
};

/**
 * Components - relevant complaint
 * @date 07/06/2023 - 09:54:58
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const RelevantForm: React.FC<RelevantFormProps> = ({ aduanItem }) => {
	const {
		handleSubmit,
		control,
		register,
		formState: { errors },
	} = useForm<RelevantFormType>({
		resolver: zodResolver(schema),
		defaultValues: useGetDefaultValues(aduanItem),
	});
	const router = useRouter();

	const { mutate: postAduan, isLoading: submitPostLoading } = usePostAduan();
	const { mutate: putAduan, isLoading: submitPutLoading } = usePutAduan();

	const formSubmit = handleSubmit((data) => {
		const formName = 'aduan-form';
		deleteCookies(formName, [
			...undesirableProperties,
			'note_tidak_relevan',
			'tgl_verifikasi_pengembalian',
		]);
		setCookies(formName, data);
		const dataPayload = getCookies(formName);
		const lampiranFileStorage = getFileFromLocalStorage('aduan-file');

		const dataToSend = {
			...dataPayload,
			lampiran_aduan_file:
				lampiranFileStorage || dataPayload.lampiran_aduan_file,
		};

		if (dataToSend.id) {
			return putAduan(dataToSend, {
				onSuccess: () => {
					router.push('/madrasah/safeguard/aduan');
				},
			});
		} else {
			return postAduan(dataToSend, {
				onSuccess: () => {
					router.push('/madrasah/safeguard/aduan');
				},
			});
		}
	});

	return (
		<Box>
			<Heading
				bg="gray.100"
				fontWeight={600}
				fontSize="sm"
				p={{ base: 2, md: 3 }}
				my={4}
			>
				3 . Form Berita Acara Penyelesain Pengaduan
			</Heading>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					formSubmit(e);
				}}
			>
				<VStack my={4} spacing={4} w="full">
					<Text alignSelf="flex-start" textColor="bkba.600" fontSize="sm">
						Pihak yang menyampaikan pengaduan
					</Text>
					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="nama_pengadu"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Nama
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								disabled
								{...register('nama_pengadu')}
								_disabled={{ bg: 'gray.100' }}
								autoComplete="off"
								fontSize="sm"
							/>
						</Flex>
					</FormControl>
					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="pekerjaan_pengadu"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Pekerjaan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								disabled
								{...register('pekerjaan_pengadu')}
								_disabled={{ bg: 'gray.100' }}
								autoComplete="off"
								fontSize="sm"
							/>
						</Flex>
					</FormControl>
					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="alamat_pengadu"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Alamat
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								disabled
								{...register('alamat_pengadu')}
								autoComplete="off"
								_disabled={{ bg: 'gray.100' }}
								fontSize="sm"
							/>
						</Flex>
					</FormControl>
					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="nomor_hp_pengadu"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Nomor HP
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								disabled
								{...register('nomor_hp_pengadu')}
								_disabled={{ bg: 'gray.100' }}
								autoComplete="off"
								fontSize="sm"
							/>
						</Flex>
					</FormControl>
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<Text alignSelf="flex-start" textColor="bkba.600" fontSize="sm">
						Pihak Penerima Aduan
					</Text>
					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="nama_petugas"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Nama
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								disabled
								{...register('nama_petugas')}
								_disabled={{ bg: 'gray.100' }}
								autoComplete="off"
								fontSize="sm"
							/>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.pekerjaan_petugas)}
					>
						<FormLabel
							w="32%"
							htmlFor="pekerjaan_petugas"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Pekerjaan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								{...register('pekerjaan_petugas')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Pekerjaan"
							/>
							<FormErrorMessage>
								{errors?.pekerjaan_petugas?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.alamat_petugas)}
					>
						<FormLabel
							w="32%"
							htmlFor="alamat_petugas"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Alamat
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								{...register('alamat_petugas')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Alamat"
							/>
							<FormErrorMessage>
								{errors?.alamat_petugas?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.nomor_hp_petugas)}
					>
						<FormLabel
							w="32%"
							htmlFor="nomor_hp_petugas"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Nomor HP
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								{...register('nomor_hp_petugas')}
								autoComplete="off"
								fontSize="sm"
								placeholder="No HP"
							/>
							<FormErrorMessage>
								{errors?.nomor_hp_petugas?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<Text alignSelf="flex-start" textColor="bkba.600" fontSize="sm">
						Deskripsi Pengaduan dan Respon Pengaduan
					</Text>
					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="nomor_pengaduan"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Nomor Pengaduan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								_disabled={{ bg: 'gray.100' }}
								disabled
								{...register('nomor_pengaduan')}
								autoComplete="off"
								fontSize="sm"
							/>
						</Flex>
					</FormControl>

					<FormControl flexDir="row" display="flex">
						<FormLabel
							w="32%"
							htmlFor="deskripsi_aduan"
							fontSize="13px"
							fontWeight={500}
						>
							Deskripsi Pengaduan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Textarea
								id="deskripsi_aduan"
								fontSize="13px"
								bg="white"
								rows={7}
								disabled
								{...register('deskripsi_aduan')}
								_disabled={{ bg: 'gray.100' }}
							/>
						</Flex>
					</FormControl>

					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.respon_aduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="respon_aduan"
							fontSize="13px"
							fontWeight={500}
						>
							Respon Aduan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Textarea
								id="respon_aduan"
								fontSize="13px"
								placeholder="Masukkan respon pengaduan"
								bg="white"
								rows={7}
								{...register('respon_aduan')}
							/>
							<FormErrorMessage>
								{errors?.respon_aduan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>

					<FormControl isInvalid={Boolean(errors.is_pengadu_menerima)}>
						<FormLabel htmlFor="jenis_sampah" fontSize="13px" fontWeight={500}>
							Pilih yang Sesuai
						</FormLabel>
						<Controller
							name="is_pengadu_menerima"
							control={control}
							render={({ field }) => (
								<>
									<RadioGroup m={0} {...field} w="full">
										<Stack direction="column">
											<Radio size="sm" value="true" colorScheme="green">
												<Text ml={1} fontSize="13px">
													Bahwa pihak pertama telah menerima jawaban dan
													penyelesaian atas pengaduan yang dimaksud. Dengan
													demikian, pengaduan Nomor 01 dinyatakan{' '}
													<Text as="b">TELAH DISELESAIKAN</Text>.
												</Text>
											</Radio>
											<Radio size="sm" value="false" colorScheme="green">
												<Text ml={1} fontSize="13px">
													Bahwa Pihak Pertama tidak sepakat dengan penyelesaian
													yang ditawarkan. Dengan demikian, Pengaduan Nomor 01
													dinyatakan{' '}
													<Text as="b">MASIH MEMERLUKAN TINDAK LANJUT</Text>.
												</Text>
											</Radio>
										</Stack>
										<FormErrorMessage>
											{errors.is_pengadu_menerima?.message}
										</FormErrorMessage>
									</RadioGroup>
								</>
							)}
						/>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.tgl_verifikasi_penyelesaian)}
					>
						<FormLabel
							w="full"
							htmlFor="deskripsi_aduan"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Penyelesaian Pengaduan ini telah diverifikasi oleh Petugas pada
						</FormLabel>
						<Controller
							name="tgl_verifikasi_penyelesaian"
							control={control}
							render={({ field }) => {
								return (
									<Flex w="full" flexDir="column" zIndex={100}>
										<DatePicker
											placeholder="Pilih tanggal verifikasi penyelesaian"
											selectedDate={
												field.value ? dateFromString(field.value) : null
											}
											onChange={(value) =>
												field.onChange(format(value, 'yyyy-MM-dd'))
											}
											name={field.name}
										/>
										<FormErrorMessage>
											{errors?.tgl_verifikasi_penyelesaian?.message}
										</FormErrorMessage>
									</Flex>
								);
							}}
						/>
					</FormControl>
				</VStack>
				<FormFooter isLoading={submitPostLoading || submitPutLoading} />
			</form>
		</Box>
	);
};

export default RelevantForm;
