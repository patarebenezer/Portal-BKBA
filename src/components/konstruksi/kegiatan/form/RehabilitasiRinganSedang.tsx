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
	Text,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, DeepPartial, useForm } from 'react-hook-form';
import * as z from 'zod';

import {
	listJenisPerbaikan,
	listKomponenRehabilitasi,
	listKomponenSanitasi,
} from '@/components/konstruksi/kegiatan/contentData';
import FormFooter from '@/components/konstruksi/kegiatan/FormFooter';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

import { usePostKegiatanKonstruksi } from '@/http/kegiatan-konstruksi/hooks/usePostKegiatanKonstruksi';
import {
	getDataFromLocalStorage,
	removeLocalStorageItems,
} from '@/util/getFile';
import {
	getKomponenRehabValues,
	getRehabSanitasiValues,
	getRehanRuangValues,
} from '@/util/konstruksi/convertCheckboxKonstruksi';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export interface RehabilitasiRinganSedangProps {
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
});

type RehabilitasiRinganSedangType = z.infer<typeof schema>;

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
		is_finished: 'yes',
	};
};

interface NumberInputProps {
	name: string;
	label: string;
	labelWidth?: string;
}

/**
 * Components - Rehabilitasi ringan sedang form
 * @date 03/07/2023 - 08:39:51
 *
 * @returns {*}
 */
const RehabilitasiRinganSedang: React.FC<RehabilitasiRinganSedangProps> = ({
	kegiatanItem,
}) => {
	const [_, setStepKegiatan] = useAtom(stepBarKegiatan);

	const kodeBantuanStorage = getDataFromLocalStorage('kode_bantuan');
	const filePksStorage = getDataFromLocalStorage('file_pks');
	const { mutate: postKegiatanKonstruksi, isLoading } =
		usePostKegiatanKonstruksi();

	const {
		handleSubmit,
		watch,
		control,
		register,
		formState: { errors },
	} = useForm<RehabilitasiRinganSedangType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(kegiatanItem),
	});

	const jenisRehabilitasi = watch('rehab_ruang');
	const komponenSanitasi = watch('rehab_fasilitas_sanitasi');

	const formSubmit = handleSubmit((data) => {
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
		return postKegiatanKonstruksi(dataToSend, {
			onSuccess: () => {
				setStepKegiatan(stepBarKegiatan.init);
				removeLocalStorageItems(['kode_bantuan', 'file_pks']);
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
						{...register(
							name as keyof DeepPartial<RehabilitasiRinganSedangType>,
							{ valueAsNumber: true }
						)}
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
				Rehabilitasi Kategori Ringan dan Sedang Untuk Ruang Belajar & Fasilitas
				Sanitasi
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
								{jenisRehabilitasi?.[index]?.kode_rehab_ruang ===
									item.kode_rehab_ruang &&
									item.specifications.length === 1 && (
										<>
											<ReusableNumberInput
												name={`rehab_ruang.${index}.jumlah_ruang`}
												label="Jumlah Ruang"
												labelWidth="100px"
											/>
										</>
									)}
								{jenisRehabilitasi?.[index]?.kode_rehab_ruang ===
									item.kode_rehab_ruang &&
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
				</VStack>
				<FormFooter isLoading={isLoading} />
			</form>
		</Box>
	);
};

export default RehabilitasiRinganSedang;
