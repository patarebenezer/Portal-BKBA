import {
	Box,
	Checkbox,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	NumberDecrementStepper,
	NumberIncrementStepper,
	NumberInput,
	NumberInputField,
	NumberInputStepper,
	Radio,
	RadioGroup,
	Stack,
	Text,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, DeepPartial, useForm } from 'react-hook-form';
import * as z from 'zod';

import FileInput from '@/components/general/file_input/FileInput';
import {
	listJenisPerbaikan,
	listKomponenRehabilitasi,
	listKomponenSanitasi,
} from '@/components/konstruksi/kegiatan/contentData';
import FormFooter from '@/components/konstruksi/kegiatan/FormFooter';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

import { usePostKegiatanKonstruksi } from '@/http/kegiatan-konstruksi/hooks/usePostKegiatanKonstruksi';
import {
	convertFileToBase64,
	getDataFromLocalStorage,
	removeLocalStorageItems,
} from '@/util/getFile';
import {
	getKomponenRehabValues,
	getRehabSanitasiValues,
	getRehanRuangValues,
} from '@/util/konstruksi/convertCheckboxKonstruksi';

import { typeOfFileValidation } from '@/types/file';
import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export interface RehabilitasiCianjurProps {
	kegiatanItem?: KegiatanKonstruksi;
}

const schema = z.object({
	is_finished: z.string(),
	rehab_ruang: z
		.array(
			z.object({
				kode_rehab_ruang: z.string().optional().default(''),
				jumlah_ruang: z.number().optional(),
				jumlah_toilet_pria: z.number().optional(),
				jumlah_toilet_wanita: z.number().optional(),
			})
		)
		.refine((items) => items.some((item) => item.kode_rehab_ruang !== ''), {
			message: 'Jenis perbaikan wajib diisi',
		}),
	komponen_rehab_ruang: z
		.array(
			z.object({
				kode_komponen_rehab_ruang: z.string().optional().default(''),
			})
		)
		.refine(
			(items) => items.some((item) => item.kode_komponen_rehab_ruang !== ''),
			{
				message: 'Komponen rehabilitasi wajib diisi',
			}
		),
	rehab_fasilitas_sanitasi: z
		.array(
			z.object({
				kode_rehab_fasilitas_sanitasi: z.string().optional().default(''),
				jumlah_toilet_pria: z.number().optional(),
				jumlah_toilet_wanita: z.number().optional(),
				jumlah_toilet_difabel: z.number().optional(),
			})
		)
		.refine(
			(items) =>
				items.some((item) => item.kode_rehab_fasilitas_sanitasi !== ''),
			{
				message: 'Komponen sanitasi wajib diisi',
			}
		),
	pengalihan_bantuan_bkba_cianjur: z.object({
		dok_perabot: z
			.string()
			.min(1, { message: 'Ketersediaan pengadaan perabot wajib diisi' }),
		dok_peralatan_pembelajaran: z.string().min(1, {
			message: 'Ketersediaan pengadaan peralatan pembelajaran wajib diisi',
		}),
		dok_pengadaan_buku: z
			.string()
			.min(1, { message: 'Ketersediaan pengadaan buku wajib diisi' }),
		file_dokumen: typeOfFileValidation({
			message: 'Dokumen teknis harus diisi',
		}).optional(),
	}),
});

type RehabilitasiCianjurType = z.infer<typeof schema>;

const useDefaultValues = (kegiatanItem?: KegiatanKonstruksi) => {
	const rehabRuangValues = getRehanRuangValues(
		listJenisPerbaikan,
		kegiatanItem?.rehab_ruang ?? []
	);
	const komponenRehabValues = getKomponenRehabValues(
		listKomponenRehabilitasi,
		kegiatanItem?.komponen_rehab_ruang ?? []
	);
	const fasilitasSanitasiValues = getRehabSanitasiValues(
		listKomponenSanitasi,
		kegiatanItem?.rehab_fasilitas_sanitasi ?? []
	);
	return {
		rehab_ruang: rehabRuangValues,
		komponen_rehab_ruang: komponenRehabValues,
		rehab_fasilitas_sanitasi: fasilitasSanitasiValues,
		pengalihan_bantuan_bkba_cianjur: {
			dok_perabot:
				kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.dok_perabot ?? '',
			dok_peralatan_pembelajaran:
				kegiatanItem?.pengalihan_bantuan_bkba_cianjur
					?.dok_peralatan_pembelajaran ?? '',
			dok_pengadaan_buku:
				kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.dok_pengadaan_buku ?? '',
			file_dokumen: kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.url_dokumen
				? new File([], '')
				: '',
		},
		is_finished: 'yes',
	};
};

interface NumberInputProps {
	name: string;
	label: string;
	labelWidth?: string;
}

/**
 * Components - Rehabilitasi khusus cianjur form
 * @date 03/07/2023 - 08:40:12
 *
 * @returns {*}
 */
const RehabilitasiCianjur: React.FC<RehabilitasiCianjurProps> = ({
	kegiatanItem,
}) => {
	const [_, setStepKegiatan] = useAtom(stepBarKegiatan);

	const kodeBantuanStorage = getDataFromLocalStorage('kode_bantuan');
	const filePksStorage = getDataFromLocalStorage('file_pks');
	const { mutateAsync: postKegiatanKonstruksi, isLoading } =
		usePostKegiatanKonstruksi();

	const {
		handleSubmit,
		watch,
		control,
		register,
		formState: { errors },
	} = useForm<RehabilitasiCianjurType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(kegiatanItem),
	});

	const jenisRehabilitasi = watch('rehab_ruang');
	const komponenSanitasi = watch('rehab_fasilitas_sanitasi');

	const formSubmit = handleSubmit(async (data) => {
		const fasilitasSanitasi = data.rehab_fasilitas_sanitasi.filter(
			(item) => item.kode_rehab_fasilitas_sanitasi !== ''
		);
		const rehabRuang = data.rehab_ruang.filter(
			(item) => item.kode_rehab_ruang !== ''
		);
		const komponenRehab = data.komponen_rehab_ruang.filter(
			(item) => item.kode_komponen_rehab_ruang !== ''
		);
		const dataToSend = {
			...data,
			komponen_rehab_ruang: komponenRehab,
			rehab_ruang: rehabRuang,
			rehab_fasilitas_sanitasi: fasilitasSanitasi,
			kode_bantuan_konstruksi: kodeBantuanStorage,
			file_pks: filePksStorage?.file_pks,
		};
		if (data.pengalihan_bantuan_bkba_cianjur?.file_dokumen?.name) {
			try {
				const base64String = await convertFileToBase64(
					data.pengalihan_bantuan_bkba_cianjur.file_dokumen
				);
				dataToSend.pengalihan_bantuan_bkba_cianjur.file_dokumen = base64String;
			} catch (error) {
				console.error(error);
			}
		}
		return await postKegiatanKonstruksi(dataToSend, {
			onSuccess: () => {
				removeLocalStorageItems(['kode_bantuan', 'file_pks']);
				setStepKegiatan(stepBarKegiatan.init);
			},
		});
	});

	const ReusableNumberInput: React.FC<NumberInputProps> = ({
		name,
		label,
		labelWidth = '200px',
	}) => {
		return (
			<Flex gap={2} pl={5} my={2}>
				<Text fontSize="sm" color="gray.500" w={labelWidth}>
					{label}
				</Text>
				<NumberInput defaultValue={1} min={0} size="xs" w="70px">
					<NumberInputField
						{...register(name as keyof DeepPartial<RehabilitasiCianjurType>, {
							valueAsNumber: true,
						})}
					/>
					<NumberInputStepper>
						<NumberIncrementStepper />
						<NumberDecrementStepper />
					</NumberInputStepper>
				</NumberInput>
			</Flex>
		);
	};

	return (
		<Box>
			<Heading
				bg="gray.100"
				fontWeight={600}
				fontSize="sm"
				p={{ base: 2, md: 3 }}
			>
				Bantuan Afirmasi khusus Cianjur
			</Heading>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={!!errors.rehab_ruang}>
						<FormLabel htmlFor="rehab_ruang" fontSize="13px" fontWeight={600}>
							Jenis perbaikan berdasarkan jenis ruang
						</FormLabel>
						{listJenisPerbaikan.map((item, index) => (
							<Box key={Number(index)}>
								<FormControl>
									<Controller
										name={`rehab_ruang.${index}.kode_rehab_ruang`}
										control={control}
										render={({ field }) => {
											return (
												<Checkbox
													size="sm"
													colorScheme="green"
													{...field}
													onChange={(e) =>
														field.onChange(
															e.target.checked ? item.kode_rehab_ruang : ''
														)
													}
													isChecked={field.value === item.kode_rehab_ruang}
												>
													{item.name}
												</Checkbox>
											);
										}}
									/>
								</FormControl>
								{jenisRehabilitasi?.[index]?.kode_rehab_ruang &&
									item.specifications.length === 1 && (
										<>
											<ReusableNumberInput
												name={`rehab_ruang.${index}.jumlah_ruang`}
												label="Jumlah Ruang"
												labelWidth="100px"
											/>
										</>
									)}
								{jenisRehabilitasi?.[index]?.kode_rehab_ruang &&
									item.specifications.length > 1 && (
										<>
											<ReusableNumberInput
												name={`rehab_ruang.${index}.jumlah_toilet_pria`}
												label="Jumlah Ruang Toilet Pria"
											/>
											<ReusableNumberInput
												name={`rehab_ruang.${index}.jumlah_toilet_wanita`}
												label="Jumlah Ruang Toilet Wanita"
											/>
										</>
									)}
							</Box>
						))}
						<FormErrorMessage>{errors?.rehab_ruang?.message}</FormErrorMessage>
					</FormControl>
					<FormControl isInvalid={!!errors.komponen_rehab_ruang}>
						<FormLabel
							htmlFor="komponen_rehab_ruang"
							fontSize="13px"
							fontWeight={600}
						>
							Komponen ruang/bangunan yang direhabilitasi
						</FormLabel>
						{listKomponenRehabilitasi.map((item, index) => (
							<Box key={Number(index)}>
								<FormControl>
									<Controller
										name={`komponen_rehab_ruang.${index}.kode_komponen_rehab_ruang`}
										control={control}
										render={({ field }) => {
											return (
												<Checkbox
													size="sm"
													colorScheme="green"
													{...field}
													onChange={(e) =>
														field.onChange(
															e.target.checked
																? item.kode_komponen_rehab_ruang
																: ''
														)
													}
													isChecked={
														field.value === item.kode_komponen_rehab_ruang
													}
												>
													{item.name}
												</Checkbox>
											);
										}}
									/>
								</FormControl>
							</Box>
						))}
						<FormErrorMessage>
							{errors?.komponen_rehab_ruang?.message}
						</FormErrorMessage>
					</FormControl>
					<FormControl isInvalid={!!errors.rehab_fasilitas_sanitasi}>
						<FormLabel
							htmlFor="rehab_fasilitas_sanitasi"
							fontSize="13px"
							fontWeight={600}
						>
							Khusus Madrasah yang melakukan rehabilitasi fasilitas Sanitasi,
							komponen sanitasi apa saja yang diperbaiki/dibuat baru
						</FormLabel>
						{listKomponenSanitasi.map((item, index) => (
							<Box key={Number(index)}>
								<FormControl>
									<Controller
										name={`rehab_fasilitas_sanitasi.${index}.kode_rehab_fasilitas_sanitasi`}
										control={control}
										render={({ field }) => {
											return (
												<Checkbox
													size="sm"
													colorScheme="green"
													{...field}
													onChange={(e) =>
														field.onChange(
															e.target.checked
																? item.kode_rehab_fasilitas_sanitasi
																: ''
														)
													}
													isChecked={
														field.value === item.kode_rehab_fasilitas_sanitasi
													}
												>
													{item.name}
												</Checkbox>
											);
										}}
									/>
								</FormControl>
								{komponenSanitasi?.[index]?.kode_rehab_fasilitas_sanitasi ===
									'rehab_fasilitas_sanitasi_2' &&
									item.specifications && (
										<>
											<ReusableNumberInput
												name={`rehab_fasilitas_sanitasi.${index}.jumlah_toilet_pria`}
												label="Jumlah Ruang Toilet Pria"
											/>
											<ReusableNumberInput
												name={`rehab_fasilitas_sanitasi.${index}.jumlah_toilet_wanita`}
												label="Jumlah Ruang Toilet Wanita"
											/>
											<ReusableNumberInput
												name={`rehab_fasilitas_sanitasi.${index}.jumlah_toilet_difabel`}
												label="Jumlah Ruang Toilet Difabel"
											/>
										</>
									)}
							</Box>
						))}
						<FormErrorMessage>
							{errors?.rehab_fasilitas_sanitasi?.message}
						</FormErrorMessage>
					</FormControl>
					<FormLabel fontSize="13px" fontWeight={600} alignSelf="flex-start">
						4. Khusus madrasah penerima Bantuan Afirmasi Khusus Cianjur tetapi
						tidak melakukan rehabilitas
					</FormLabel>

					<FormControl
						isInvalid={!!errors.pengalihan_bantuan_bkba_cianjur?.dok_perabot}
					>
						<FormLabel fontSize="13px" fontWeight={400} alignSelf="flex-start">
							a. Apakah Dokumen Teknis Dokumen Perabot tersedia?
						</FormLabel>
						<Controller
							name="pengalihan_bantuan_bkba_cianjur.dok_perabot"
							control={control}
							render={({ field }) => (
								<RadioGroup {...field}>
									<Stack direction="row">
										<Radio size="sm" value="ya" colorScheme="green">
											Ya
										</Radio>
										<Radio size="sm" value="tidak" colorScheme="green">
											Tidak
										</Radio>
									</Stack>
								</RadioGroup>
							)}
						/>

						<FormErrorMessage>
							{errors?.pengalihan_bantuan_bkba_cianjur?.dok_perabot?.message}
						</FormErrorMessage>
					</FormControl>

					<FormControl
						isInvalid={
							!!errors.pengalihan_bantuan_bkba_cianjur
								?.dok_peralatan_pembelajaran
						}
					>
						<FormLabel fontSize="13px" fontWeight={400} alignSelf="flex-start">
							b. Apakah Dokumen Teknis Pengadaan Peralatan Pembelajaran
							tersedia?
						</FormLabel>
						<Controller
							name="pengalihan_bantuan_bkba_cianjur.dok_peralatan_pembelajaran"
							control={control}
							render={({ field }) => (
								<RadioGroup {...field}>
									<Stack direction="row">
										<Radio size="sm" value="ya" colorScheme="green">
											Ya
										</Radio>
										<Radio size="sm" value="tidak" colorScheme="green">
											Tidak
										</Radio>
									</Stack>
								</RadioGroup>
							)}
						/>

						<FormErrorMessage>
							{
								errors?.pengalihan_bantuan_bkba_cianjur
									?.dok_peralatan_pembelajaran?.message
							}
						</FormErrorMessage>
					</FormControl>
					<FormControl
						isInvalid={
							!!errors.pengalihan_bantuan_bkba_cianjur?.dok_pengadaan_buku
						}
					>
						<FormLabel fontSize="13px" fontWeight={400} alignSelf="flex-start">
							c. Apakah Dokumen Teknis Pengadaan Buku tersedia?
						</FormLabel>
						<Controller
							name="pengalihan_bantuan_bkba_cianjur.dok_pengadaan_buku"
							control={control}
							render={({ field }) => (
								<RadioGroup {...field}>
									<Stack direction="row">
										<Radio size="sm" value="ya" colorScheme="green">
											Ya
										</Radio>
										<Radio size="sm" value="tidak" colorScheme="green">
											Tidak
										</Radio>
									</Stack>
								</RadioGroup>
							)}
						/>
						<FormErrorMessage>
							{
								errors?.pengalihan_bantuan_bkba_cianjur?.dok_pengadaan_buku
									?.message
							}
						</FormErrorMessage>
					</FormControl>
					<FormControl
						isInvalid={!!errors.pengalihan_bantuan_bkba_cianjur?.file_dokumen}
					>
						<FormLabel htmlFor="file_dokumen" fontSize="13px" fontWeight={400}>
							Unggah Dokumen Teknis
						</FormLabel>
						<Controller
							name="pengalihan_bantuan_bkba_cianjur.file_dokumen"
							control={control}
							render={({ fieldState: { error }, field }) => {
								return (
									<FileInput
										key="file_dokumen"
										errorMessage={error?.message}
										placeholderText='Klik atau seret-lepas "Dokumen" disini'
										{...field}
										initialValue={
											kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.url_dokumen
										}
										onChange={(file) => {
											field.onChange(file);
										}}
									/>
								);
							}}
						/>
					</FormControl>
				</VStack>
				<FormFooter isLoading={isLoading} />
			</form>
		</Box>
	);
};

export default RehabilitasiCianjur;
