import { Button, Divider, Flex, Icon } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';
import { BiSend } from 'react-icons/bi';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

export interface FormFooterProps {
	isLoading?: boolean;
}

/**
 * Footer - kegiatan konstrusi form page
 * @date 26/06/2023 - 15:07:15
 *
 * @param {{ isLoading: any; }} { isLoading }
 * @returns {*}
 */
const FormFooter: React.FC<FormFooterProps> = ({ isLoading }) => {
	const [step, setStep] = useAtom(stepBarKegiatan);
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
						}}
					>
						Sebelumnya
					</Button>
				)}
				<Button
					rightIcon={<Icon as={step === 2 ? BiSend : FiArrowRight} />}
					bg="bkba.500"
					color="white"
					type="submit"
					fontWeight="normal"
					px={6}
					_hover={{ bg: 'transparant' }}
					isDisabled={isLoading}
				>
					{step === 2 ? 'Simpan' : 'Selanjutnya'}
				</Button>
			</Flex>
		</>
	);
};

export default FormFooter;
