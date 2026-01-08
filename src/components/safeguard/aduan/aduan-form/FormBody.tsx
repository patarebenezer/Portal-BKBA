import { Box, Center, Spinner } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import ComplaintsForm from '@/components/safeguard/aduan/aduan-form/form/ComplaintsForm';
import ConfirmationForm from '@/components/safeguard/aduan/aduan-form/form/ConfirmationForm';
import IrrelevantForm from '@/components/safeguard/aduan/aduan-form/form/IrrelevantForm';
import RelevantForm from '@/components/safeguard/aduan/aduan-form/form/RelevantForm';
import FormHeader from '@/components/safeguard/aduan/aduan-form/FormHeader';

import { stepBarAduan } from '@/store/safeguard/aduan';

import { useGetAduanDetail } from '@/http/aduan/hooks/useGetAduanDetail';
import { useGetReferensiMediaAduan } from '@/http/aduan/hooks/useGetReferensiMedianAduan';
import { useGetReferensiTujuanAduan } from '@/http/aduan/hooks/useGetReferensiTujuanAduan';
import { getCookies, setCookies } from '@/util/formCookies';

import { Aduan } from '@/types/safeguard/aduan/aduan';

export interface FormBodyProps {
	aduanId?: string;
}

const FormBody: React.FC<FormBodyProps> = ({ aduanId }) => {
	const [stepAduan] = useAtom(stepBarAduan);
	const form_aduan_key = 'aduan-form';

	const { data: refTujuanAduanData, isLoading: refTujuanAduanLoading } =
		useGetReferensiTujuanAduan();
	const { data: refMediaAduanData, isLoading: refMediaAduanLoading } =
		useGetReferensiMediaAduan();
	const { data: aduanDetailData, isLoading: aduanDetailLoading } =
		useGetAduanDetail({ id: aduanId ?? '' });

	const loadingData =
		aduanId && aduanDetailLoading
			? aduanDetailLoading || refTujuanAduanLoading || refMediaAduanLoading
			: refTujuanAduanLoading || refMediaAduanLoading;

	if (
		aduanId &&
		!loadingData &&
		!Object.keys(getCookies(form_aduan_key)).length
	) {
		setCookies(form_aduan_key, aduanDetailData);
	}

	const getComponentBody = (step: number, aduanItem: Aduan): JSX.Element => {
		switch (step) {
			case 2: {
				return <ConfirmationForm aduanItem={aduanItem} />;
			}
			case 3: {
				return aduanItem?.is_relevan === 'true' ? (
					<RelevantForm aduanItem={aduanItem} />
				) : (
					<IrrelevantForm aduanItem={aduanItem} />
				);
			}
			default: {
				return (
					<ComplaintsForm
						aduanItem={aduanItem}
						listMediaAduan={refMediaAduanData}
						listTujuanAduan={refTujuanAduanData}
					/>
				);
			}
		}
	};

	const aduanItem = getCookies(form_aduan_key);
	const componentBody = getComponentBody(stepAduan, aduanItem);

	return (
		<Box
			mx={{ base: 4, md: 8 }}
			my={{ base: 2, md: 4 }}
			p={{ base: 2, md: 6 }}
			border="1px solid"
			borderColor="gray.200"
		>
			{loadingData ? (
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
