import { Flex, Icon, Progress, Text } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';
import { MdClose } from 'react-icons/md';

import BaseLink from '@/components/links/BaseLink';

import { progressBarAduan, stepBarAduan } from '@/store/safeguard/aduan';

import { Aduan } from '@/types/safeguard/aduan/aduan';

export interface FormHeaderProps {}

export interface FormHeaderProps {
	aduanItem?: Aduan;
}

/**
 * Header - form aduan page
 * @date 07/06/2023 - 09:43:08
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const FormHeader: React.FC<FormHeaderProps> = ({ aduanItem }) => {
	const [stepAduan] = useAtom(stepBarAduan);
	const [progressAduan] = useAtom(progressBarAduan);

	return (
		<>
			<Flex
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				w="full"
			>
				<Text fontSize="16px" fontWeight={600} lineHeight="20px" mb={4}>
					{aduanItem ? 'Ubah' : 'Tambah'} Pengaduan
				</Text>
				<BaseLink href="/madrasah/safeguard/aduan">
					<Icon as={MdClose} fontSize={22} />
				</BaseLink>
			</Flex>
			<Flex flexDir="row" justify="space-between" align="center">
				<Progress
					hasStripe
					colorScheme="green"
					value={progressAduan}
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
					{stepAduan} of 3
				</Text>
			</Flex>
		</>
	);
};

export default FormHeader;
