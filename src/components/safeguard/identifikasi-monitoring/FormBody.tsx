import { Box, Center, Spinner } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import K3LForm1 from '@/components/safeguard/identifikasi-monitoring/form/K3LForm1';
import K3LForm2 from '@/components/safeguard/identifikasi-monitoring/form/K3LForm2';
import K3LForm3 from '@/components/safeguard/identifikasi-monitoring/form/K3LForm3';
import K3LForm4 from '@/components/safeguard/identifikasi-monitoring/form/K3LForm4';
import K3LForm5 from '@/components/safeguard/identifikasi-monitoring/form/K3LForm5';
import SosialForm1 from '@/components/safeguard/identifikasi-monitoring/form/SosialForm1';
import SosialForm2 from '@/components/safeguard/identifikasi-monitoring/form/SosialForm2';
import SosialForm3 from '@/components/safeguard/identifikasi-monitoring/form/SosialForm3';
import FormHeader from '@/components/safeguard/identifikasi-monitoring/FormHeader';

import { stepBarIdentifikasi } from '@/store/safeguard/identifikasiMonitoring';

import { useGetReferensiResiko } from '@/http/identifikasi-monitoring/hooks/useGetReferensiResiko';

import { ReferensiResiko } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';
import { IdentifikasiMonitoring } from '@/types/safeguard/identifikasi-monitoring/identifikasiMonitoring';
export interface FormBodyProps {
	identifikasiData?: IdentifikasiMonitoring;
}

/**
 * Identifikasi Monitoring Form Body Page
 * @date 07/06/2023 - 13:05:33
 *
 * @returns {*}
 */
const FormBody: React.FC<FormBodyProps> = ({ identifikasiData }) => {
	const [step] = useAtom(stepBarIdentifikasi);
	const { data, isLoading } = useGetReferensiResiko();

	let componentBody: JSX.Element;

	switch (step) {
		case 2: {
			componentBody = (
				<K3LForm2
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_2') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		case 3: {
			componentBody = (
				<K3LForm3
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_3') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		case 4: {
			componentBody = (
				<K3LForm4
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_4') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		case 5: {
			componentBody = (
				<K3LForm5
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_5') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		case 6: {
			componentBody = (
				<SosialForm1
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_6') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		case 7: {
			componentBody = (
				<SosialForm2
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_7') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		case 8: {
			componentBody = (
				<SosialForm3
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_8') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
		default: {
			componentBody = (
				<K3LForm1
					refRisiko={
						data?.find((obj) => obj.kode === 'risiko_1') as ReferensiResiko
					}
					identifikasiData={identifikasiData}
				/>
			);
			break;
		}
	}

	return (
		<Box
			mx={{ base: 4, md: 8 }}
			my={{ base: 2, md: 4 }}
			p={{ base: 2, md: 6 }}
			border="1px solid"
			borderColor="gray.200"
		>
			{isLoading ? (
				<Center h="200px">
					<Spinner />
				</Center>
			) : (
				<>
					<FormHeader />
					{componentBody}
				</>
			)}
		</Box>
	);
};

export default FormBody;
