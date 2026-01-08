import {
	Box,
	Checkbox,
	CheckboxGroup,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	Input,
	Radio,
	RadioGroup,
	Stack,
	Textarea,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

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

import {
	IdentifikasiMonitoring,
	IdentifikasiMonitoringItem,
	ReferensiItem,
	ReferensiResiko,
} from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';
export interface K3LForm2Props {
	refRisiko?: ReferensiResiko;
	identifikasiData?: IdentifikasiMonitoring;
}

const schema = z
	.object({
		kode_risiko: z.string(),
		status_risiko: z
			.string()
			.min(1, { message: 'Dampak kegiatan wajib diisi' }),
		item_risiko_k4: z.string().array(),
		item_risiko_k4_lainnya: z.string().optional(),
		item_mitigasi_k4: z.string().array(),
		item_mitigasi_k4_lainnya: z.string().optional(),
		hasil_monitoring: z.string(),
	})
	.refine(
		(input) => !(input.status_risiko === 'ya' && !input.item_risiko_k4?.length),
		{
			message: 'Sumber Kebisingan wajib diisi',
			path: ['item_risiko_k4'],
		}
	)
	.refine(
		(input) =>
			!(input.status_risiko === 'ya' && !input.item_mitigasi_k4?.length),
		{
			message: 'Mitigasi dan monitoring wajib diisi',
			path: ['item_mitigasi_k4'],
		}
	)
	.refine(
		(input) => !(input.status_risiko === 'ya' && !input.hasil_monitoring),
		{
			message: 'Hasil monitoring wajib diisi',
			path: ['hasil_monitoring'],
		}
	)
	.refine(
		(input) =>
			!(
				input.status_risiko === 'ya' &&
				input.item_risiko_k4?.includes('item_risiko_10') &&
				!input.item_risiko_k4_lainnya
			),
		{
			message: 'Sumber lainnya wajib diisi',
			path: ['item_risiko_k4'],
		}
	)
	.refine(
		(input) =>
			!(
				input.status_risiko === 'ya' &&
				input.item_mitigasi_k4?.includes('mitigasi_9') &&
				!input.item_mitigasi_k4_lainnya
			),
		{
			message: 'Mitigasi dan monitoring lainnya wajib diisi',
			path: ['item_mitigasi_k4'],
		}
	);

type K3LForm2Type = z.infer<typeof schema>;

const useDefaultValues = (
	identifikasiData?: IdentifikasiMonitoring,
	kodeRisiko?: string
) => {
	const identifikasiItem = identifikasiData?.item_identifikasi?.find(
		(obj) => obj.kode_risiko === 'risiko_2'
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
				(item) => item.kode_item_risiko === 'item_risiko_10'
			)?.additional_info ?? '',
		item_mitigasi_k4_lainnya:
			identifikasiItem?.item_mitigasi_k4?.find(
				(item) => item.kode_item_mitigasi === 'mitigasi_9'
			)?.additional_info ?? '',
		kode_risiko: kodeRisiko ?? '',
		status_risiko: identifikasiItem?.status_risiko ?? '',
	};
};

/**
 * Component - pencemaran lingkungan form
 * @date 14/06/2023 - 05:24:10
 *
 * @param {{ refRisiko: any; identifikasiData: any; }} { refRisiko, identifikasiData }
 * @returns {*}
 */
const K3LForm2: React.FC<K3LForm2Props> = ({ refRisiko, identifikasiData }) => {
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
	} = useForm<K3LForm2Type>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(identifikasiData, refRisiko?.kode),
	});

	const statusRisiko = watch('status_risiko');
	const itemRisiko = watch('item_risiko_k4');
	const itemMitigasi = watch('item_mitigasi_k4');

	const sortItemResiko = (data: ReferensiItem[]): ReferensiItem[] =>
		data.sort((a, b) => {
			if (a.kode === 'item_risiko_10') {
				return 1;
			}
			if (b.kode === 'item_risiko_10') {
				return -1;
			}
			return a.kode.localeCompare(b.kode);
		});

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
				'item_risiko_10'
			),
			item_mitigasi_k4: convertCheckboxMitigasi(
				data.item_mitigasi_k4,
				refRisiko?.item_mitigasi,
				data.item_mitigasi_k4_lainnya,
				'mitigasi_9'
			),
		};
		if (dataToSend.status_risiko === 'tidak') {
			dataToSend.item_risiko_k4 = [];
			dataToSend.item_mitigasi_k4 = [];
			dataToSend.hasil_monitoring = '';
		}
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
			<Heading
				bg="gray.100"
				fontWeight={600}
				fontSize="sm"
				p={{ base: 2, md: 3 }}
				my={4}
			>
				A. Kesehatan, Keselamatan Kerja dan Lingkungan (K3L)
			</Heading>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={Boolean(errors.status_risiko)}>
						<FormLabel htmlFor="status_risiko" fontSize="13px" fontWeight={500}>
							Apakah kegiatan rehabilitasi/pembangunan menimbulkan kebisingan,
							getaran, debu, pencemaran udara pada area madrasah dan lingkungan
							sekitar?
						</FormLabel>
						<Controller
							name="status_risiko"
							control={control}
							render={({ field }) => (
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
							)}
						/>
						<FormErrorMessage>
							{errors?.status_risiko?.message}
						</FormErrorMessage>
					</FormControl>
					{statusRisiko === 'ya' && (
						<>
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
											<CheckboxGroup
												value={field.value}
												onChange={field.onChange}
											>
												<Stack direction="column" spacing={1}>
													{sortItemResiko(refRisiko?.item_risiko ?? []).map(
														(item_risiko, index) => {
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
														}
													)}
												</Stack>
											</CheckboxGroup>
											{itemRisiko?.includes('item_risiko_10') && (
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
											<CheckboxGroup
												value={field.value}
												onChange={field.onChange}
											>
												<Stack direction="column" spacing={1}>
													{refRisiko?.item_mitigasi?.map(
														(mitigasiItem, index) => {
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
														}
													)}
												</Stack>
											</CheckboxGroup>
											{itemMitigasi?.includes('mitigasi_9') && (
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
						</>
					)}
				</VStack>
				<IdentifikasiMonitoringFooter isLoading={isLoading} />
			</form>
		</Box>
	);
};

export default K3LForm2;
