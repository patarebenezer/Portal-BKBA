import {
	Accordion,
	AccordionButton,
	AccordionIcon,
	AccordionItem,
	AccordionPanel,
	Box,
	Checkbox,
	CheckboxGroup,
	Modal,
	ModalBody,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Stack,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import ListKabupatenKotaCheckFilter from '@/components/pemeriksa/ListKabupatenKotaCheckFilter';
import ListProvinsiCheckFilter from '@/components/pemeriksa/ListProvinsiCheckFilter';

import { initialFilterPemeriksa } from '@/store/pemeriksa';

export interface PopupFilterProps {
	filterDisclosure: UseDisclosureReturn;
}

const PopupFilter: React.FC<PopupFilterProps> = ({ filterDisclosure }) => {
	const [filter, setFilter] = useAtom(initialFilterPemeriksa);

	return (
		<Modal
			isOpen={filterDisclosure.isOpen}
			onClose={filterDisclosure.onClose}
			size="sm"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader pb={0}>
					<Text fontSize="14px" fontWeight={700}>
						Filter
					</Text>
				</ModalHeader>
				<ModalBody mb={4}>
					<Accordion allowToggle border="transparent">
						<AccordionItem>
							<AccordionButton
								fontSize="14px"
								fontWeight={500}
								px={0}
								_expanded={{ color: 'bkba.600' }}
							>
								<Box as="span" flex="1" textAlign="left">
									Jenjang
								</Box>
								<AccordionIcon />
							</AccordionButton>
							<AccordionPanel px={1}>
								<CheckboxGroup
									colorScheme="blue"
									value={filter.jenjang}
									onChange={(value) =>
										setFilter((prev) => ({
											...prev,
											jenjang: value,
										}))
									}
								>
									<Stack spacing={1} direction={['row', 'column']}>
										<Checkbox size="sm" value="mi">
											MI
										</Checkbox>
										<Checkbox size="sm" value="mts">
											MTs
										</Checkbox>
										<Checkbox size="sm" value="ma">
											MA
										</Checkbox>
									</Stack>
								</CheckboxGroup>
							</AccordionPanel>
						</AccordionItem>
						<AccordionItem>
							<AccordionButton
								fontSize="14px"
								fontWeight={500}
								px={0}
								_expanded={{ color: 'bkba.600' }}
							>
								<Box as="span" flex="1" textAlign="left">
									Provinsi
								</Box>
								<AccordionIcon />
							</AccordionButton>
							<AccordionPanel px={1} pt={0}>
								<ListProvinsiCheckFilter />
							</AccordionPanel>
						</AccordionItem>
						<AccordionItem>
							<AccordionButton
								fontSize="14px"
								fontWeight={500}
								px={0}
								_expanded={{ color: 'bkba.600' }}
							>
								<Box as="span" flex="1" textAlign="left">
									Kabupaten
								</Box>
								<AccordionIcon />
							</AccordionButton>
							<AccordionPanel px={1}>
								<ListKabupatenKotaCheckFilter />
							</AccordionPanel>
						</AccordionItem>
					</Accordion>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupFilter;
