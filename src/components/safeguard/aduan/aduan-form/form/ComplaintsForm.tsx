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
	Select,
	Stack,
	Text,
	Textarea,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import DatePicker from '@/components/general/date_picker/DatePicker';
import FileImageInput from '@/components/general/file_input/FileImageInput';
import FormFooter from '@/components/safeguard/aduan/aduan-form/FormFooter';

import { progressBarAduan, stepBarAduan } from '@/store/safeguard/aduan';

import { dateFromString } from '@/util/date';
import { deleteCookies, setCookies } from '@/util/formCookies';
import { getFileFromLocalStorage } from '@/util/getFile';

import {
	Aduan,
	ListAduan,
	listKomponenAduan,
	listLampiranAduan,
} from '@/types/safeguard/aduan/aduan';
export interface ComplaintsFormProps {
	aduanItem?: Aduan;
	listTujuanAduan?: ListAduan[];
	listMediaAduan?: ListAduan[];
}

const schema = z
	.object({
		nama_petugas: z.string().min(1, { message: 'Nama petugas wajib diisi' }),
		nomor_pengaduan: z
			.string()
			.min(1, { message: '	Nomor pengaduan wajib diisi' }),
		tujuan_aduan_id: z
			.string()
			.min(1, { message: 'Tujuan pengaduan wajib diisi' }),
		media_aduan_id: z
			.string()
			.min(1, { message: 'Media pengaduan wajib diisi' }),
		nama_pengadu: z.string().min(1, { message: 'Nama pengadu wajib diisi' }),
		pekerjaan_pengadu: z
			.string()
			.min(1, { message: 'Pekerjaan pengadu wajib diisi' }),
		alamat_pengadu: z
			.string()
			.min(1, { message: 'Alamat pengadu wajib diisi' }),
		nomor_hp_pengadu: z
			.string()
			.min(1, { message: 'Nomor HP wajib diisi' })
			.regex(/^08[1-9]\d{6,10}$/, {
				message: 'Nomor hp tidak valid',
			}),
		gender_pengadu: z
			.string()
			.min(1, { message: 'Jenis Kelamin pengadu wajib diisi' }),
		judul_aduan: z.string().min(1, { message: 'Judul aduan wajib diisi' }),
		deskripsi_aduan: z
			.string()
			.min(1, { message: 'Deskripsi pengaduan wajib diisi' }),
		lingkup_aduan: z
			.string()
			.min(1, { message: 'Lingkup pengaduan wajib diisi' }),
		tgl_aduan: z
			.string()
			.min(1, { message: 'Tanggal pengaduan diterima wajib diisi' }),
		tgl_verifikasi_aduan: z
			.string()
			.min(1, { message: 'Tanggal verifikasi aduan wajib diisi' }),
		lampiran_aduan: z.string().optional(),
		lampiran_aduan_file: z.any().optional(),
	})
	.refine((input) => !(input.lampiran_aduan && !input.lampiran_aduan_file), {
		message: 'Lampiran wajib diisi',
		path: ['lampiran_aduan_file'],
	});

type ComplaintsFormType = z.infer<typeof schema>;

// eslint-disable-next-line sonarjs/cognitive-complexity
const useGetDefaultValues = (aduanItem?: Aduan) => {
	return {
		nama_petugas: aduanItem?.nama_petugas ?? '',
		nomor_pengaduan: aduanItem?.nomor_pengaduan ?? '',
		tujuan_aduan_id: aduanItem?.tujuan_aduan_id ?? '',
		media_aduan_id: aduanItem?.media_aduan_id ?? '',
		nama_pengadu: aduanItem?.nama_pengadu ?? '',
		pekerjaan_pengadu: aduanItem?.pekerjaan_pengadu ?? '',
		nomor_hp_pengadu: aduanItem?.nomor_hp_pengadu ?? '',
		alamat_pengadu: aduanItem?.alamat_pengadu ?? '',
		gender_pengadu: aduanItem?.gender_pengadu ?? '',
		judul_aduan: aduanItem?.judul_aduan ?? '',
		deskripsi_aduan: aduanItem?.deskripsi_aduan ?? '',
		lingkup_aduan: aduanItem?.lingkup_aduan ?? '',
		lampiran_aduan: aduanItem?.lampiran_aduan ?? '',
		lampiran_aduan_file: aduanItem?.lampiran_aduan_file ?? '',
		tgl_aduan: aduanItem?.tgl_aduan ?? '',
		tgl_verifikasi_aduan: aduanItem?.tgl_verifikasi_aduan ?? '',
	};
};

/**
 * Components - complaints form
 * @date 07/06/2023 - 09:43:56
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const ComplaintsForm: React.FC<ComplaintsFormProps> = ({
	aduanItem,
	listMediaAduan,
	listTujuanAduan,
}) => {
	const [stepAduan, setStepAduan] = useAtom(stepBarAduan);
	const [progressAduan, setProgressAduan] = useAtom(progressBarAduan);
	const [fileName, setFileName] = React.useState<string>('');
	const file_aduan_key = 'aduan-file';

	React.useEffect(() => {
		const lampiranFileStorage = getFileFromLocalStorage(file_aduan_key);
		if (lampiranFileStorage) {
			setFileName(lampiranFileStorage.name);
		}
	}, []);

	const {
		handleSubmit,
		control,
		watch,
		register,
		formState: { errors },
	} = useForm<ComplaintsFormType>({
		resolver: zodResolver(schema),
		defaultValues: useGetDefaultValues(aduanItem),
	});

	const lampiranPengaduan = watch('lampiran_aduan');

	const formSubmit = handleSubmit((data) => {
		if (!data.lampiran_aduan) {
			delete data.lampiran_aduan_file;
			deleteCookies('aduan-form', ['lampiran_aduan_file']);
		}
		setCookies('aduan-form', data);
		setStepAduan(stepAduan + 1);
		setProgressAduan(progressAduan + 33.33);
	});

	const handleFileImageInput = (file: File) => {
		const reader = new FileReader();
		reader.onload = (loadEvent) => handleFileLoad(loadEvent, file);
		reader.readAsArrayBuffer(file);
	};

	const handleFileLoad = (event: ProgressEvent<FileReader>, file: File) => {
		const binaryData = event.target?.result as ArrayBuffer;

		const fileData = {
			name: file.name,
			lastModified: file.lastModified,
			size: file.size,
			data: Array.from(new Uint8Array(binaryData)),
		};

		localStorage.setItem(file_aduan_key, JSON.stringify(fileData));
	};

	return (
		<Box>
			<Heading
				bg="gray.100"
				fontWeight={600}
				fontSize="sm"
				p={{ base: 2, md: 3 }}
				my={4}
			>
				1. Pencatatan Pengaduan
			</Heading>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.nama_petugas)}
					>
						<FormLabel
							w="32%"
							htmlFor="nama_petugas"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Nama Petugas Pengisi Formulir
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								{...register('nama_petugas')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Nama Petugas"
							/>
							<FormErrorMessage>
								{errors?.nama_petugas?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.nomor_pengaduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="nomor_pengaduan"
							fontSize="13px"
							fontWeight={500}
							mb={0}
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
								{...register('nomor_pengaduan')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Nomor pengaduan"
							/>
							<FormErrorMessage>
								{errors?.nomor_pengaduan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.tujuan_aduan_id)}
					>
						<FormLabel
							w="32%"
							htmlFor="tujuan_aduan_id"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Pengaduan Disampaikan Kepada
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Select
								_focusVisible={{
									outline: 'none',
								}}
								{...register('tujuan_aduan_id')}
								autoComplete="off"
								borderColor="gray.300"
								placeholder="Pilih tujuan aduan"
								fontSize="13px"
							>
								{listTujuanAduan?.map((tujuanItem) => (
									<option key={tujuanItem?.kode} value={tujuanItem?.kode}>
										{tujuanItem?.nama}
									</option>
								))}
							</Select>
							<FormErrorMessage>
								{errors?.tujuan_aduan_id?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.media_aduan_id)}
					>
						<FormLabel
							w="32%"
							htmlFor="media_aduan_id"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Pengaduan Disampaikan Melalui
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Select
								_focusVisible={{
									outline: 'none',
								}}
								{...register('media_aduan_id')}
								autoComplete="off"
								borderColor="gray.300"
								placeholder="Pilih media aduan"
								fontSize="13px"
							>
								{listMediaAduan?.map((mediaItem) => (
									<option key={mediaItem?.kode} value={mediaItem?.kode}>
										{mediaItem?.nama}
									</option>
								))}
							</Select>
							<FormErrorMessage>
								{errors?.media_aduan_id?.message}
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
						Pihak yang menyampaikan pengaduan
					</Text>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.nama_pengadu)}
					>
						<FormLabel
							w="32%"
							htmlFor="nama_pengadu"
							fontSize="13px"
							fontWeight={500}
							mb={0}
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
								{...register('nama_pengadu')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Nama pengadu"
							/>
							<FormErrorMessage>
								{errors?.nama_pengadu?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.pekerjaan_pengadu)}
					>
						<FormLabel
							w="32%"
							htmlFor="pekerjaan_pengadu"
							fontSize="13px"
							fontWeight={500}
							mb={0}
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
								{...register('pekerjaan_pengadu')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Pekerjaan pengadu"
							/>
							<FormErrorMessage>
								{errors?.pekerjaan_pengadu?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.alamat_pengadu)}
					>
						<FormLabel
							w="32%"
							htmlFor="alamat_pengadu"
							fontSize="13px"
							fontWeight={500}
							mb={0}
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
								{...register('alamat_pengadu')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Alamat pengadu"
							/>
							<FormErrorMessage>
								{errors?.alamat_pengadu?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.nomor_hp_pengadu)}
					>
						<FormLabel
							w="32%"
							htmlFor="nomor_hp_pengadu"
							fontSize="13px"
							fontWeight={500}
							mb={0}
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
								autoComplete="off"
								fontSize="sm"
								placeholder="Nomor hp pengadu"
							/>
							<FormErrorMessage>
								{errors?.nomor_hp_pengadu?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>

					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.gender_pengadu)}
					>
						<FormLabel
							w="32%"
							htmlFor="gender_pengadu"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Jenis Kelamin
						</FormLabel>
						<Controller
							name="gender_pengadu"
							control={control}
							render={({ field }) => (
								<RadioGroup m={0} {...field} w="full">
									<Stack direction="row">
										<Radio size="sm" value="pria" colorScheme="green">
											Pria
										</Radio>
										<Radio size="sm" value="wanita" colorScheme="green">
											Wanita
										</Radio>
									</Stack>
									<FormErrorMessage>
										{errors.gender_pengadu?.message}
									</FormErrorMessage>
								</RadioGroup>
							)}
						/>
					</FormControl>
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.judul_aduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="judul_aduan"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Judul Pengaduan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Input
								type="text"
								_focusVisible={{
									outline: 'none',
								}}
								{...register('judul_aduan')}
								autoComplete="off"
								fontSize="sm"
								placeholder="Judul pengaduan"
							/>
							<FormErrorMessage>
								{errors?.judul_aduan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.deskripsi_aduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="deskripsi_aduan"
							fontSize="13px"
							fontWeight={500}
							mb={0}
						>
							Deskripsi Pengaduan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Textarea
								id="deskripsi_aduan"
								fontSize="13px"
								placeholder="Masukkan deskripsi pengaduan"
								{...register('deskripsi_aduan')}
								bg="white"
								rows={7}
							/>
							<FormErrorMessage>
								{errors?.deskripsi_aduan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.tgl_aduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="deskripsi_aduan"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Tanggal Pengaduan Diterima
						</FormLabel>
						<Controller
							name="tgl_aduan"
							control={control}
							render={({ field }) => {
								return (
									<Flex w="full" flexDir="column" zIndex={100}>
										<DatePicker
											placeholder="Pilih tanggal pengaduan diterima"
											selectedDate={
												field.value ? dateFromString(field.value) : null
											}
											onChange={(value) =>
												field.onChange(format(value, 'yyyy-MM-dd'))
											}
											name={field.name}
										/>
										<FormErrorMessage>
											{errors?.tgl_aduan?.message}
										</FormErrorMessage>
									</Flex>
								);
							}}
						/>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.lingkup_aduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="lingkup_aduan"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Lingkup Pengaduan
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Select
								_focusVisible={{
									outline: 'none',
								}}
								{...register('lingkup_aduan')}
								autoComplete="off"
								borderColor="gray.300"
								placeholder="Pilih lingkup pengaduan"
								fontSize="13px"
							>
								{listKomponenAduan.map((komponenItem) => (
									<option key={komponenItem.kode} value={komponenItem.kode}>
										{komponenItem.nama}
									</option>
								))}
							</Select>
							<FormErrorMessage>
								{errors?.lingkup_aduan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.lampiran_aduan)}
					>
						<FormLabel
							w="32%"
							htmlFor="lampiran_aduan"
							fontSize="13px"
							fontWeight={500}
							mb={0}
							alignSelf="center"
						>
							Lampiran Pengaduan
							<br />
							<Text as="i" textColor="gray.500">
								(optional)
							</Text>
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Select
								_focusVisible={{
									outline: 'none',
								}}
								autoComplete="off"
								borderColor="gray.300"
								placeholder="Pilih lampiran pengaduan (optional)"
								{...register('lampiran_aduan')}
								fontSize="13px"
							>
								{listLampiranAduan.map((lampiranItem) => (
									<option key={lampiranItem.kode} value={lampiranItem.kode}>
										{lampiranItem.nama}
									</option>
								))}
							</Select>
							<FormErrorMessage>
								{errors?.lampiran_aduan?.message}
							</FormErrorMessage>
						</Flex>
					</FormControl>
					{lampiranPengaduan && (
						<FormControl
							flexDir="row"
							display="flex"
							isInvalid={Boolean(errors.lampiran_aduan_file)}
						>
							<FormLabel
								w="32%"
								htmlFor="lampiran_aduan_file"
								fontSize="13px"
								fontWeight={500}
								mb={0}
							>
								Lampiran File Pengaduan
							</FormLabel>
							<Flex flexDir="column" w="full">
								<Controller
									name="lampiran_aduan_file"
									control={control}
									render={({ fieldState: { error }, field }) => {
										return (
											<FileImageInput
												key="lampiran_aduan_file"
												errorMessage={error?.message}
												placeholderText='Klik atau seret-lepas "Foto/Dokumen" disini'
												{...field}
												initialValue={
													fileName || (aduanItem?.lampiran_aduan_file as string)
												}
												onChange={(file) => {
													handleFileImageInput(file as File);
													field.onChange(file);
												}}
											/>
										);
									}}
								/>
							</Flex>
						</FormControl>
					)}
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<FormControl
						flexDir="row"
						display="flex"
						isInvalid={Boolean(errors.tgl_verifikasi_aduan)}
					>
						<FormLabel
							w="full"
							htmlFor="deskripsi_aduan"
							fontSize="13px"
							fontWeight={500}
							alignSelf="center"
						>
							Pengaduan ini telah diverifikasi dan divalidasi oleh petugas pada
						</FormLabel>
						<Controller
							name="tgl_verifikasi_aduan"
							control={control}
							render={({ field }) => {
								return (
									<Flex w="full" flexDir="column" zIndex={100}>
										<DatePicker
											placeholder="Pilih tanggal verifikasi dan validasi pengaduan"
											selectedDate={
												field.value ? dateFromString(field.value) : null
											}
											onChange={(value) =>
												field.onChange(format(value, 'yyyy-MM-dd'))
											}
											name={field.name}
										/>
										<FormErrorMessage>
											{errors?.tgl_verifikasi_aduan?.message}
										</FormErrorMessage>
									</Flex>
								);
							}}
						/>
					</FormControl>
				</VStack>
				<FormFooter />
			</form>
		</Box>
	);
};

export default ComplaintsForm;
