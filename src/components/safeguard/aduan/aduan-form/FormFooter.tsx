import { Button, Divider, Flex, Icon } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';
import { BiSend } from 'react-icons/bi';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

import { progressBarAduan, stepBarAduan } from '@/store/safeguard/aduan';

export interface FormFooterProps {
	isLoading?: boolean;
}

/**
 * submit button - form aduan page
 * @date 07/06/2023 - 09:42:28
 *
 * @param {{ isLoading: any; }} { isLoading }
 * @returns {*}
 */
const FormFooter: React.FC<FormFooterProps> = ({ isLoading }) => {
	const [stepAduan, setStepAduan] = useAtom(stepBarAduan);
	const [progressAduan, setProgressAduan] = useAtom(progressBarAduan);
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
				justify={stepAduan > 1 ? 'space-between' : 'flex-end'}
				py={4}
			>
				{stepAduan > 1 && (
					<Button
						leftIcon={<Icon as={FiArrowLeft} />}
						fontWeight="normal"
						border="1px solid"
						borderColor="gray.300"
						px={6}
						bg="white"
						_hover={{ bg: 'transparant' }}
						onClick={() => {
							setStepAduan(stepAduan - 1);
							setProgressAduan(progressAduan - 33.33);
						}}
					>
						Sebelumnya
					</Button>
				)}
				<Button
					rightIcon={<Icon as={stepAduan === 3 ? BiSend : FiArrowRight} />}
					bg="bkba.500"
					color="white"
					type="submit"
					fontWeight="normal"
					px={6}
					_hover={{ bg: 'transparant' }}
					isDisabled={isLoading}
				>
					{stepAduan === 3 ? 'Simpan' : 'Selanjutnya'}
				</Button>
			</Flex>
		</>
	);
};

export default FormFooter;
