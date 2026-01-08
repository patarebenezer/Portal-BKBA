import {
	Box,
	Center,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	Radio,
	RadioGroup,
	Stack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import FormFooter from '@/components/safeguard/aduan/aduan-form/FormFooter';

import { progressBarAduan, stepBarAduan } from '@/store/safeguard/aduan';

import { setCookies } from '@/util/formCookies';

import { Aduan } from '@/types/safeguard/aduan/aduan';

export interface ConfirmationFormProps {
	aduanItem?: Aduan;
}

const schema = z.object({
	is_relevan: z.string().min(1, { message: 'Relevansi pengaduan wajib diisi' }),
});

type ConfirmationFormType = z.infer<typeof schema>;

/**
 * Components - confirmation relevance
 * @date 07/06/2023 - 09:51:43
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const ConfirmationForm: React.FC<ConfirmationFormProps> = ({ aduanItem }) => {
	const [stepAduan, setStepAduan] = useAtom(stepBarAduan);
	const [progressAduan, setProgressAduan] = useAtom(progressBarAduan);
	const {
		handleSubmit,
		control,
		formState: { errors },
	} = useForm<ConfirmationFormType>({
		resolver: zodResolver(schema),
		defaultValues: {
			is_relevan: aduanItem?.is_relevan?.toString() ?? '',
		},
	});

	const formSubmit = handleSubmit((data) => {
		setCookies('aduan-form', data);
		setStepAduan(stepAduan + 1);
		setProgressAduan(progressAduan + 33.33);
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
				2. Relevansi Pengaduan
			</Heading>
			<form onSubmit={formSubmit}>
				<Center
					my={4}
					p={4}
					w="full"
					rounded="sm"
					bg="green.50"
					border="1px solid"
					borderColor="green.100"
					justifyContent="center"
					alignItems="center"
					justifyItems="center"
					textAlign="center"
				>
					<FormControl
						justifyContent="center"
						alignItems="center"
						justifyItems="center"
						textAlign="center"
						w="full"
						isInvalid={Boolean(errors.is_relevan)}
					>
						<FormLabel
							w="full"
							htmlFor="is_relevan"
							fontSize="16px"
							fontWeight={600}
						>
							Apakah pengaduan tersebut relevan?
						</FormLabel>
						<Controller
							name="is_relevan"
							control={control}
							render={({ field }) => (
								<RadioGroup m={0} {...field}>
									<Stack direction="row">
										<Radio size="md" value="true" colorScheme="green">
											Ya
										</Radio>
										<Radio size="md" value="false" colorScheme="green">
											Tidak
										</Radio>
									</Stack>
								</RadioGroup>
							)}
						/>
						<FormErrorMessage>{errors.is_relevan?.message}</FormErrorMessage>
					</FormControl>
				</Center>
				<FormFooter />
			</form>
		</Box>
	);
};

export default ConfirmationForm;
