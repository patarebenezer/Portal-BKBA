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
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import {
	listJenisPerbaikanBerat,
	listKomponenRehabilitasi,
} from '@/components/konstruksi/kegiatan/contentData';
import FormFooter from '@/components/konstruksi/kegiatan/FormFooter';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

import { usePostKegiatanKonstruksi } from '@/http/kegiatan-konstruksi/hooks/usePostKegiatanKonstruksi';
import {
	getDataFromLocalStorage,
	removeLocalStorageItems,
} from '@/util/getFile';
import { getKomponenRehabValues } from '@/util/konstruksi/convertCheckboxKonstruksi';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export interface RehabilitasiBeratProps {
	kegiatanItem?: KegiatanKonstruksi;
}

const schema = z.object({
	is_finished: z.string(),
	rehab_ruang: z
		.array(
			z.object({
				kode_rehab_ruang: z.string().optional().default(''),
				jumlah_ruang: z.number().optional(),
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
});

type RehabilitasiBeratType = z.infer<typeof schema>;

const useDefaultValues = (kegiatanItem?: KegiatanKonstruksi) => {
	const rehabRuangValues =
		kegiatanItem?.rehab_ruang
			?.filter((item) => item.kode_rehab_ruang === 'rehab_ruang_1')
			.map((item) => ({
				kode_rehab_ruang: item.kode_rehab_ruang,
				jumlah_ruang:
					item.jumlah_ruang && item.jumlah_ruang > 2 ? 2 : item.jumlah_ruang,
			})) ?? [];
	const komponenRehabValues = getKomponenRehabValues(
		listKomponenRehabilitasi,
		kegiatanItem?.komponen_rehab_ruang ?? []
	);
	return {
		rehab_ruang: rehabRuangValues,
		komponen_rehab_ruang: komponenRehabValues,
		is_finished: 'yes',
	};
};

/**
 * Components - Rehabilitasi berat form
 * @date 03/07/2023 - 08:40:40
 *
 * @returns {*}
 */
const RehabilitasiBerat: React.FC<RehabilitasiBeratProps> = ({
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
	} = useForm<RehabilitasiBeratType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(kegiatanItem),
	});

	const formSubmit = handleSubmit((data) => {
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

	const jenisRehabilitasi = watch('rehab_ruang');

	return (
		<Box>
			<Heading
				bg="gray.100"
				fontWeight={600}
				fontSize="sm"
				p={{ base: 2, md: 3 }}
			>
				Rehabilitasi Kategori Berat untuk Ruang Kelas
			</Heading>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={!!errors.rehab_ruang}>
						<FormLabel htmlFor="rehab_ruang" fontSize="13px" fontWeight={600}>
							Jenis perbaikan berdasarkan jenis ruang
						</FormLabel>
						{listJenisPerbaikanBerat.map((item, index) => (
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
									item.specifications && (
										<Flex gap={2} pl={5} my={2}>
											<Text fontSize="sm" color="gray.500" w="100px">
												Jumlah Ruang
											</Text>
											<NumberInput
												defaultValue={1}
												min={0}
												max={2}
												size="xs"
												w="70px"
											>
												<NumberInputField
													{...register(`rehab_ruang.${index}.jumlah_ruang`, {
														valueAsNumber: true,
													})}
												/>
												<NumberInputStepper>
													<NumberIncrementStepper />
													<NumberDecrementStepper />
												</NumberInputStepper>
											</NumberInput>
										</Flex>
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
				</VStack>
				<FormFooter isLoading={isLoading} />
			</form>
		</Box>
	);
};

export default RehabilitasiBerat;
