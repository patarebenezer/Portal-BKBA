import { Button, Divider, Flex, Icon } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';
import { BiSend } from 'react-icons/bi';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

import {
	progressBarIdentifikasi,
	stepBarIdentifikasi,
} from '@/store/safeguard/identifikasiMonitoring';

export interface FormFooterProps {
	isLoading?: boolean;
}

/**
 * Footer - identifikasi form page
 * @date 07/06/2023 - 13:06:11
 *
 * @param {{ isLoading: any; }} { isLoading }
 * @returns {*}
 */
const FormFooter: React.FC<FormFooterProps> = ({ isLoading }) => {
	const [step, setStep] = useAtom(stepBarIdentifikasi);
	const [progress, setProgress] = useAtom(progressBarIdentifikasi);
	return (
		<>
			<Divider
				borderColor="gray.300"
				borderStyle="dashed"
				borderWidth="2px"
				py="1px"
			/>
			<Flex
				w="full"
				fontSize="sm"
				justify={step > 1 ? 'space-between' : 'flex-end'}
				py={4}
			>
				{step > 1 && (
					<Button
						leftIcon={<Icon as={FiArrowLeft} />}
						fontWeight="normal"
						border="1px solid"
						borderColor="gray.300"
						px={6}
						bg="white"
						_hover={{ bg: 'transparant' }}
						onClick={() => {
							setStep(step - 1);
							setProgress(progress - 12.5);
						}}
					>
						Sebelumnya
					</Button>
				)}
				<Button
					rightIcon={<Icon as={step === 8 ? BiSend : FiArrowRight} />}
					bg="bkba.500"
					color="white"
					type="submit"
					fontWeight="normal"
					px={6}
					_hover={{ bg: 'transparant' }}
					isDisabled={isLoading}
				>
					{step === 8 ? 'Simpan' : 'Selanjutnya'}
				</Button>
			</Flex>
		</>
	);
};

export default FormFooter;
