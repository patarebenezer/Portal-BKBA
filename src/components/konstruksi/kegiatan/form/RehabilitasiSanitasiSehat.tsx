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

import { listKomponenSanitasi } from '@/components/konstruksi/kegiatan/contentData';
import FormFooter from '@/components/konstruksi/kegiatan/FormFooter';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

import { usePostKegiatanKonstruksi } from '@/http/kegiatan-konstruksi/hooks/usePostKegiatanKonstruksi';
import {
	getDataFromLocalStorage,
	removeLocalStorageItems,
} from '@/util/getFile';
import { getRehabSanitasiValues } from '@/util/konstruksi/convertCheckboxKonstruksi';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export interface RehabilitasiSanitasiSehatProps {
	kegiatanItem?: KegiatanKonstruksi;
}

const schema = z.object({
	is_finished: z.string(),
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

type RehabilitasiSanitasiSehatType = z.infer<typeof schema>;

const useDefaultValues = (kegiatanItem?: KegiatanKonstruksi) => {
	const fasilitasSanitasiValues = getRehabSanitasiValues(
		listKomponenSanitasi,
		kegiatanItem?.rehab_fasilitas_sanitasi ?? []
	);
	return {
		rehab_fasilitas_sanitasi: fasilitasSanitasiValues,
		is_finished: 'yes',
	};
};

interface NumberInputProps {
	name: string;
	label: string;
}

/**
 * Components - Rehabilitasi sanitasi sehat form
 * @date 03/07/2023 - 08:39:29
 *
 * @returns {*}
 */
const RehabilitasiSanitasiSehat: React.FC<RehabilitasiSanitasiSehatProps> = ({
	kegiatanItem,
}) => {
	const [_, setStepKegiatan] = useAtom(stepBarKegiatan);

	const kodeBantuanStorage = getDataFromLocalStorage('kode_bantuan');
	const filePksStorage = getDataFromLocalStorage('file_pks');
	const { mutate: postKegiatanKonstruksi, isLoading } =
		usePostKegiatanKonstruksi();
	const {
		handleSubmit,
		control,
		register,
		watch,
		formState: { errors },
	} = useForm<RehabilitasiSanitasiSehatType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(kegiatanItem),
	});

	const formSubmit = handleSubmit(
		(data) => {
			const fasilitasSanitasi = data.rehab_fasilitas_sanitasi.filter(
				(item) => item.kode_rehab_fasilitas_sanitasi !== ''
			);
			const dataToSend = {
				...data,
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
		},
		(error) => {
			console.error('form error', error);
		}
	);

	const komponenSanitasi = watch('rehab_fasilitas_sanitasi');

	const ReusableNumberInput: React.FC<NumberInputProps> = ({ name, label }) => {
		return (
			<Flex gap={2} pl={5} my={2}>
				<Text fontSize="sm" color="gray.500" w="200px">
					{label}
				</Text>
				<NumberInput defaultValue={1} min={0} size="xs" w="70px">
					<NumberInputField
						{...register(
							name as keyof DeepPartial<RehabilitasiSanitasiSehatType>,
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
				Bantuan Pembangunan Sanitasi Sehat
			</Heading>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={!!errors.rehab_fasilitas_sanitasi} mb={4}>
						<FormLabel
							htmlFor="rehab_fasilitas_sanitasi"
							fontSize="13px"
							fontWeight={600}
						>
							Khusus Madrasah yang melakukan rehabilitasi fasilitas Sanitasi,
							komponen sanitasi apa saja yang diperbaiki/dibuat baru
						</FormLabel>
						{listKomponenSanitasi.map((item, index) => {
							return (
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
							);
						})}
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

export default RehabilitasiSanitasiSehat;
