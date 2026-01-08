import {
	Box,
	Flex,
	Input,
	InputGroup,
	InputRightElement,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
} from '@chakra-ui/react';
import * as React from 'react';
import { BiSearch } from 'react-icons/bi';

import TableMateri from '@/components/konstruksi/materi/Table/TableMateri';

export interface MateriMainProps {}

/**
 * Main component - Materi Konstruksi page
 * @date 26/06/2023 - 11:51:21
 *
 * @returns {*}
 */
const MateriMain: React.FC<MateriMainProps> = () => {
	return (
		<Box m={{ base: 4, md: 8 }}>
			<Flex justifyContent="flex-end">
				<Box width="35%">
					<InputGroup mb="6">
						<Input type="tel" placeholder="Pencarian" paddingRight={0} />
						<InputRightElement pointerEvents="none" paddingRight={2}>
							<BiSearch color="gray.300" />
						</InputRightElement>
					</InputGroup>
				</Box>
			</Flex>
			<Tabs isManual variant="enclosed" defaultIndex={2}>
				<TabList>
					<Tab>Petunjuk Pelaksanaan (Juklak)</Tab>
					<Tab>Petunjuk Teknis (Juknis)</Tab>
					<Tab>Format</Tab>
				</TabList>
				<TabPanels>
					<TabPanel>
						<p>Petunjuk Pelaksanaan (Juklak)</p>
					</TabPanel>
					<TabPanel>
						<p>Petunjuk Teknis (Juknis)</p>
					</TabPanel>
					<TabPanel>
						<TableMateri />
					</TabPanel>
				</TabPanels>
			</Tabs>
		</Box>
	);
};

export default MateriMain;
