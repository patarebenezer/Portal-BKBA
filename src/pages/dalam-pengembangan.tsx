import { Box, Button, VStack } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import React from 'react';

import { NextPageWithLayout } from '@/pages/page';

const DalamPengembanganPage: NextPageWithLayout = () => {
	const router = useRouter();

	return (
		<Box w="100vw" h="100vh" display="grid" placeItems="center">
			<VStack spacing={4} display="flex" flexDirection="column">
				<h1>Halaman ini masih dalam pengembangan</h1>
				<Button colorScheme="green" onClick={() => router.back()}>
					Kembali
				</Button>
			</VStack>
		</Box>
	);
};

export default DalamPengembanganPage;
