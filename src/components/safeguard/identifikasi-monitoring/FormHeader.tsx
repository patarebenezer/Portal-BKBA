import { Flex, Progress, Text } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import {
	progressBarIdentifikasi,
	stepBarIdentifikasi,
} from '@/store/safeguard/identifikasiMonitoring';

export interface FormHeaderProps {}

/**
 * Header - identifikasi form page
 * @date 07/06/2023 - 13:07:18
 *
 * @returns {*}
 */
const FormHeader: React.FC<FormHeaderProps> = () => {
	const [step] = useAtom(stepBarIdentifikasi);
	const [progress] = useAtom(progressBarIdentifikasi);

	return (
		<>
			<Text fontSize="16px" fontWeight={600} lineHeight="20px" mb={4}>
				Formulir Identifikasi Dampak Lingkungan dan Sosial, dan Monitoring Aksi
				Mitigasi
			</Text>
			<Flex flexDir="row" justify="space-between" align="center">
				<Progress
					hasStripe
					colorScheme="green"
					value={progress}
					my={4}
					w="full"
					size="sm"
					isAnimated
					mr={4}
				/>
				<Text
					fontSize="14px"
					color="gray.500"
					fontWeight={600}
					whiteSpace="nowrap"
				>
					{step} of 8
				</Text>
			</Flex>
		</>
	);
};

export default FormHeader;
