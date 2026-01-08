import {
	Box,
	Checkbox,
	CheckboxGroup,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Grid,
	GridItem,
	Heading,
	HStack,
	Input,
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
import IdentifikasiMonitoringFooter from '@/components/safeguard/identifikasi-monitoring/FormFooter';

import {
	progressBarIdentifikasi,
	stepBarIdentifikasi,
} from '@/store/safeguard/identifikasiMonitoring';

import { usePostIdentifikasiMonitoring } from '@/http/identifikasi-monitoring/hooks/usePostIdentifikasiMonitoring';
import {
	convertCheckboxMitigasi,
	convertCheckboxResiko,
} from '@/util/convertCheckbox';
import { dateFromString } from '@/util/date';

import {
	IdentifikasiMonitoring,
	IdentifikasiMonitoringItem,
	ReferensiResiko,
} from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';
export interface K3LForm1Props {
	refRisiko?: ReferensiResiko;
	identifikasiData?: IdentifikasiMonitoring;
}

const schema = z
	.object({
		kode_risiko: z.string(),
		status_risiko: z.string(),
		item_risiko_k4: z
			.array(z.string())
			.min(1, { message: 'Lingkup pekerjaan wajib diisi' }),
		item_risiko_k4_lainnya: z.string().optional(),
		item_mitigasi_k4: z
			.array(z.string())
			.min(1, { message: 'Mitigasi dan monitoring wajib diisi' }),
		item_mitigasi_k4_lainnya: z.string().optional(),
		hasil_monitoring: z
			.string()
			.min(1, { message: 'Hasil monitoring wajib diisi' }),
		tgl_awal: z
			.string()
			.min(1, { message: 'Tanggal mulai pelaksanaan wajib diisi' }),
		tgl_akhir: z
			.string()
			.min(1, { message: 'Tanggal selesai pelaksanaan wajib diisi' }),
	})
	.refine(
		(input) =>
			!(
				input.item_risiko_k4?.includes('item_risiko_5') &&
				!input.item_risiko_k4_lainnya
			),
		{
			message: 'Lingkup pekerjaan lainnya wajib diisi',
			path: ['item_risiko_k4'],
		}
	)
	.refine(
		(input) =>
			!(
				input.item_mitigasi_k4?.includes('mitigasi_6') &&
				!input.item_mitigasi_k4_lainnya
			),
		{
			message: 'Mitigasi dan monitoring lainnya wajib diisi',
			path: ['item_mitigasi_k4'],
		}
	)
	.refine((data) => data.tgl_awal < data.tgl_akhir, {
		message:
			'Tanggal selesai pelaksanaan harus setelah tanggal mulai pelaksanaan',
		path: ['tgl_akhir'],
	});

type K3LForm1Type = z.infer<typeof schema>;

const useDefaultValues = (
	identifikasiData?: IdentifikasiMonitoring,
	kodeRisiko?: string
) => {
	const identifikasiItem = identifikasiData?.item_identifikasi?.find(
		(obj) => obj.kode_risiko === 'risiko_1'
	) as IdentifikasiMonitoringItem;
	return {
		item_risiko_k4:
			identifikasiItem?.item_risiko_k4.map((item) => item?.kode_item_risiko) ??
			[],
		item_mitigasi_k4:
			identifikasiItem?.item_mitigasi_k4.map(
				(item) => item?.kode_item_mitigasi
			) ?? [],
		hasil_monitoring: identifikasiItem?.hasil_monitoring ?? '',
		item_risiko_k4_lainnya:
			identifikasiItem?.item_risiko_k4?.find(
				(item) => item.kode_item_risiko === 'item_risiko_5'
			)?.additional_info ?? '',
		item_mitigasi_k4_lainnya:
			identifikasiItem?.item_mitigasi_k4?.find(
				(item) => item.kode_item_mitigasi === 'mitigasi_6'
			)?.additional_info ?? '',
		kode_risiko: kodeRisiko ?? '',
		status_risiko: 'ya',
		tgl_awal: identifikasiData?.tgl_awal ?? '',
		tgl_akhir: identifikasiData?.tgl_akhir ?? '',
	};
};

/**
 * Component - lingkup kerja form
 * @date 14/06/2023 - 05:20:45
 *
 * @param {{ refRisiko: any; identifikasiData: any; }} { refRisiko, identifikasiData }
 * @returns {*}
 */
const K3LForm1: React.FC<K3LForm1Props> = ({ refRisiko, identifikasiData }) => {
	const [step, setStep] = useAtom(stepBarIdentifikasi);
	const [progress, setProgress] = useAtom(progressBarIdentifikasi);

	const { mutate: postIdentifikasi, isLoading } =
		usePostIdentifikasiMonitoring();

	const {
		handleSubmit,
		control,
		watch,
		register,
		setValue,
		trigger,
		formState: { errors },
	} = useForm<K3LForm1Type>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(identifikasiData, refRisiko?.kode),
	});

	const itemRisiko = watch('item_risiko_k4');
	const itemMitigasi = watch('item_mitigasi_k4');

	const handleLingkupPekerjaanLainnyaChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const kode_item_risiko = event.target.value;
		setValue('item_risiko_k4_lainnya', kode_item_risiko);
		trigger('item_risiko_k4').catch((error) => {
			console.error('trigger error', error);
		});
	};

	const handleMitigasiPekerjaanLainnyaChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const kode_item_risiko = event.target.value;
		setValue('item_mitigasi_k4_lainnya', kode_item_risiko);
		trigger('item_mitigasi_k4').catch((error) => {
			console.error('trigger error', error);
		});
	};

	const formSubmit = handleSubmit((data) => {
		const dataToSend = {
			...data,
			item_risiko_k4: convertCheckboxResiko(
				data.item_risiko_k4,
				refRisiko?.item_risiko,
				data.item_risiko_k4_lainnya,
				'item_risiko_5'
			),
			item_mitigasi_k4: convertCheckboxMitigasi(
				data.item_mitigasi_k4,
				refRisiko?.item_mitigasi,
				data.item_mitigasi_k4_lainnya,
				'mitigasi_6'
			),
		};
		delete dataToSend.item_risiko_k4_lainnya;
		delete dataToSend.item_mitigasi_k4_lainnya;
		return postIdentifikasi(
			{ data: dataToSend },
			{
				onSuccess: () => {
					setStep(step + 1);
					setProgress(progress + 12.5);
				},
			}
		);
	});

	return (
		<Box>
			<form onSubmit={formSubmit}>
				<FormControl isInvalid={!!errors.tgl_awal || !!errors.tgl_akhir}>
					<Grid templateColumns="repeat(4, 1fr)" alignItems="center">
						<GridItem>
							<FormLabel htmlFor="tgl_awal" fontWeight={600} fontSize="sm">
								Periode Pekerjaan
							</FormLabel>
						</GridItem>
						<GridItem colSpan={3}>
							<HStack>
								<Controller
									name="tgl_awal"
									control={control}
									render={({ field }) => (
										<Flex display="column" w="full">
											<DatePicker
												name={field.name}
												placeholder="Pilih tanggal mulai pekerjaan"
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
												placeholder="Pilih tanggal selesai pekerjaan"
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
				<Heading
					bg="gray.100"
					fontWeight={600}
					fontSize="sm"
					p={{ base: 2, md: 3 }}
					my={4}
				>
					A. Kesehatan, Keselamatan Kerja dan Lingkungan (K3L)
				</Heading>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={!!errors.item_risiko_k4}>
						<FormLabel
							htmlFor="item_risiko_k4"
							fontSize="13px"
							fontWeight={500}
						>
							{refRisiko?.deskripsi}
						</FormLabel>
						<Controller
							name="item_risiko_k4"
							control={control}
							render={({ field }) => (
								<>
									<CheckboxGroup value={field.value} onChange={field.onChange}>
										<Stack direction="column" spacing={1}>
											{refRisiko?.item_risiko
												?.sort((a, b) => a.kode.localeCompare(b.kode))
												.map((item_risiko, index) => {
													return (
														<Checkbox
															key={index}
															w="-webkit-fit-content"
															size="sm"
															colorScheme="green"
															value={item_risiko.kode}
														>
															{item_risiko.deskripsi || 'Lainnya'}
														</Checkbox>
													);
												})}
										</Stack>
									</CheckboxGroup>
									{itemRisiko?.includes('item_risiko_5') && (
										<Input
											type="text"
											_focusVisible={{
												outline: 'none',
											}}
											size="sm"
											{...register('item_risiko_k4_lainnya')}
											onChange={handleLingkupPekerjaanLainnyaChange}
											autoComplete="off"
											fontSize="sm"
											placeholder="lainnya"
										/>
									)}
								</>
							)}
						/>
						<FormErrorMessage>
							{errors?.item_risiko_k4?.message}
						</FormErrorMessage>
					</FormControl>
					<FormControl isInvalid={Boolean(errors.item_mitigasi_k4)}>
						<FormLabel
							htmlFor="item_mitigasi_k4"
							fontSize="13px"
							fontWeight={500}
						>
							Rencana Mitigasi dan Monitoring
						</FormLabel>
						<Controller
							name="item_mitigasi_k4"
							control={control}
							render={({ field }) => (
								<>
									<CheckboxGroup value={field.value} onChange={field.onChange}>
										<Stack direction="column" spacing={1}>
											{refRisiko?.item_mitigasi?.map((mitigasiItem, index) => {
												return (
													<Checkbox
														key={index}
														w="-webkit-fit-content"
														size="sm"
														colorScheme="green"
														value={mitigasiItem.kode}
													>
														{mitigasiItem.deskripsi || 'Lainnya'}
													</Checkbox>
												);
											})}
										</Stack>
									</CheckboxGroup>
									{itemMitigasi?.includes('mitigasi_6') && (
										<Input
											type="text"
											_focusVisible={{
												outline: 'none',
											}}
											size="sm"
											{...register('item_mitigasi_k4_lainnya')}
											onChange={handleMitigasiPekerjaanLainnyaChange}
											autoComplete="off"
											fontSize="sm"
											placeholder="lainnya"
										/>
									)}
								</>
							)}
						/>
						<FormErrorMessage>
							{errors?.item_mitigasi_k4?.message}
						</FormErrorMessage>
					</FormControl>
					<FormControl isInvalid={!!errors.hasil_monitoring}>
						<FormLabel
							htmlFor="hasil_monitoring"
							fontSize="13px"
							fontWeight={500}
							mb={2}
						>
							Hasil Monitoring
						</FormLabel>
						<Textarea
							id="alamat"
							fontSize="13px"
							placeholder="Masukan hasil monitoring"
							bg="white"
							{...register('hasil_monitoring')}
						/>
						<FormErrorMessage>
							{errors?.hasil_monitoring?.message}
						</FormErrorMessage>
					</FormControl>
				</VStack>
				<IdentifikasiMonitoringFooter isLoading={isLoading} />
			</form>
		</Box>
	);
};

export default K3LForm1;
