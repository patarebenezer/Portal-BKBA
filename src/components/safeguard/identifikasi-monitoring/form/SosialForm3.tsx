import {
	Box,
	Checkbox,
	CheckboxGroup,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	Input,
	Stack,
	Text,
	Textarea,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import IdentifikasiMonitoringFooter from '@/components/safeguard/identifikasi-monitoring/FormFooter';

import {
	progressBarIdentifikasi,
	stepBarIdentifikasi,
} from '@/store/safeguard/identifikasiMonitoring';

import { usePostIdentifikasiMonitoring } from '@/http/identifikasi-monitoring/hooks/usePostIdentifikasiMonitoring';
import { convertCheckboxMitigasi } from '@/util/convertCheckbox';

import {
	IdentifikasiMonitoring,
	IdentifikasiMonitoringItem,
	ReferensiResiko,
} from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';
export interface SosialForm3Props {
	refRisiko?: ReferensiResiko;
	identifikasiData?: IdentifikasiMonitoring;
}

const schema = z
	.object({
		kode_risiko: z.string(),
		is_finished: z.string(),
		status_risiko: z.string(),
		item_risiko_k4: z.array(z.any()),
		item_mitigasi_k4: z
			.array(z.string())
			.min(1, { message: 'Mitigasi dan monitoring wajib diisi' }),
		item_mitigasi_k4_lainnya: z.string().optional(),
		hasil_monitoring: z
			.string()
			.min(1, { message: 'Hasil monitoring wajib diisi' }),
	})
	.refine(
		(input) =>
			!(
				input.item_mitigasi_k4?.includes('mitigasi_36') &&
				!input.item_mitigasi_k4_lainnya
			),
		{
			message: 'Mitigasi dan monitoring lainnya wajib diisi',
			path: ['item_mitigasi_k4'],
		}
	);

type SosialForm3Type = z.infer<typeof schema>;

const useDefaultValues = (
	identifikasiData?: IdentifikasiMonitoring,
	kodeRisiko?: string
) => {
	const identifikasiItem = identifikasiData?.item_identifikasi?.find(
		(obj) => obj.kode_risiko === 'risiko_8'
	) as IdentifikasiMonitoringItem;
	return {
		item_risiko_k4: [],
		is_finished: 'yes',
		item_mitigasi_k4:
			identifikasiItem?.item_mitigasi_k4.map(
				(item) => item?.kode_item_mitigasi
			) ?? [],
		hasil_monitoring: identifikasiItem?.hasil_monitoring ?? '',
		item_mitigasi_k4_lainnya:
			identifikasiItem?.item_mitigasi_k4?.find(
				(item) => item.kode_item_mitigasi === 'mitigasi_36'
			)?.additional_info ?? '',
		kode_risiko: kodeRisiko ?? '',
		status_risiko: 'ya',
	};
};

/**
 * Component - kekerasan berbasis gender / pada anak form
 * @date 14/06/2023 - 05:28:17
 *
 * @param {{ refRisiko: any; identifikasiData: any; }} {
	refRisiko,
	identifikasiData,
}
 * @returns {*}
 */
const SosialForm3: React.FC<SosialForm3Props> = ({
	refRisiko,
	identifikasiData,
}) => {
	const [, setStep] = useAtom(stepBarIdentifikasi);
	const [, setProgress] = useAtom(progressBarIdentifikasi);
	const { successToast } = useClientToast();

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
	} = useForm<SosialForm3Type>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(identifikasiData, refRisiko?.kode),
	});

	const itemMitigasi = watch('item_mitigasi_k4');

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
			item_mitigasi_k4: convertCheckboxMitigasi(
				data.item_mitigasi_k4,
				refRisiko?.item_mitigasi,
				data.item_mitigasi_k4_lainnya,
				'mitigasi_36'
			),
		};

		delete dataToSend.item_mitigasi_k4_lainnya;
		return postIdentifikasi(
			{ data: dataToSend },
			{
				onSuccess: () => {
					successToast({
						title: 'Sukses',
						description: 'Identifikasi Monitoring berhasil disimpan',
					});
					setProgress(progressBarIdentifikasi.init);
					setStep(stepBarIdentifikasi.init);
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
					<Text alignSelf="flex-start" fontSize="13px" fontWeight={500}>
						{refRisiko?.deskripsi}
					</Text>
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
									{itemMitigasi?.includes('mitigasi_36') && (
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

export default SosialForm3;
