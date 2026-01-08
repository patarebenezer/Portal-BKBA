import {
	Box,
	Divider,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	Input,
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
export interface IrrelevantFormProps {
	aduanItem?: Aduan;
}

const schema = z.object({
	nomor_pengaduan: z.string().optional(),
	nama_pengadu: z.string().optional(),
	pekerjaan_pengadu: z.string().optional(),
	nomor_hp_pengadu: z.string().optional(),
	alamat_pengadu: z.string().optional(),
	note_tidak_relevan: z
		.string()
		.min(1, { message: 'Catatan pengaduan wajib diisi' }),
	tgl_verifikasi_pengembalian: z
		.string()
		.min(1, { message: 'Tanggal verifikasi pengembalian wajib diisi' }),
});

type IrrelevantFormType = z.infer<typeof schema>;

const useGetDefaultValues = (aduanItem?: Aduan) => {
	return {
		nama_pengadu: aduanItem?.nama_pengadu ?? '',
		nomor_pengaduan: aduanItem?.nomor_pengaduan ?? '',
		pekerjaan_pengadu: aduanItem?.pekerjaan_pengadu ?? '',
		nomor_hp_pengadu: aduanItem?.nomor_hp_pengadu ?? '',
		alamat_pengadu: aduanItem?.alamat_pengadu ?? '',
		note_tidak_relevan: aduanItem?.note_tidak_relevan ?? '',
		tgl_verifikasi_pengembalian: aduanItem?.tgl_verifikasi_pengembalian ?? '',
	};
};

/**
 * Components - irrelevant complaint
 * @date 07/06/2023 - 09:54:15
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const IrrelevantForm: React.FC<IrrelevantFormProps> = ({ aduanItem }) => {
	const {
		handleSubmit,
		register,
		control,
		formState: { errors },
	} = useForm<IrrelevantFormType>({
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
			'respon_aduan',
			'is_pengadu_menerima',
			'pekerjaan_petugas',
			'alamat_petugas',
			'nomor_hp_petugas',
			'tgl_verifikasi_penyelesaian',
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
				3 . Form Berita Acara Pengembalian Pengaduan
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
								disabled
								{...register('nomor_pengaduan')}
								_disabled={{ bg: 'gray.100' }}
								autoComplete="off"
								fontSize="sm"
							/>
						</Flex>
					</FormControl>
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
								{...register('nomor_hp_pengadu')}
								disabled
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
					<Box>
						<Text fontSize="sm" mb={3}>
							Pengaduan tersebut dikembalikan karena tidak relevan dengan aspek
							lingkungan dan sosial yang masuk dalam lingkup kegiatan komponen
							1-4
						</Text>
						<Text fontSize="sm">
							Bahwa Pengadu dapat memahami persoalan yang dimaksud tidak
							termasuk dalam konten pengaduan yang ditangani oleh pihak
							Madrasah. Dengan demikian penjelasan kepada Pihak Pengadu
							dinyatakan <Text as="b">TELAH DIMENGERTI.</Text>
						</Text>
					</Box>
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>

					<FormControl isInvalid={Boolean(errors.note_tidak_relevan)}>
						<FormLabel
							htmlFor="note_tidak_relevan"
							fontSize="13px"
							fontWeight={500}
						>
							Catatan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Textarea
								id="note_tidak_relevan"
								fontSize="13px"
								placeholder="Masukkan deskripsi pengaduan"
								bg="white"
								rows={7}
								{...register('note_tidak_relevan')}
							/>
							<Text as="i" fontSize="13px" mt={2} textColor="gray.500">
								(Kolom ini diisi oleh petugas apabila pengadu tidak sepakat
								dengan hasil verifikasi dan petugas akan menindaklanjuti aduan
							</Text>
							<FormErrorMessage>
								{errors?.note_tidak_relevan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.tgl_verifikasi_pengembalian)}
					>
						<FormLabel
							w="full"
							htmlFor="deskripsi_aduan"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Pengembalian Pengaduan ini telah diverifikasi oleh Petugas pada
						</FormLabel>
						<Controller
							name="tgl_verifikasi_pengembalian"
							control={control}
							render={({ field }) => {
								return (
									<Flex w="full" flexDir="column" zIndex={100}>
										<DatePicker
											placeholder="Pilih tanggal verifikasi Pengembalian"
											selectedDate={
												field.value ? dateFromString(field.value) : null
											}
											onChange={(value) =>
												field.onChange(format(value, 'yyyy-MM-dd'))
											}
											name={field.name}
										/>
										<FormErrorMessage>
											{errors?.tgl_verifikasi_pengembalian?.message}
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

export default IrrelevantForm;
