// 1. Import the extendTheme function
import { extendTheme } from '@chakra-ui/react';

// 2. Extend the theme to include custom colors, fonts, etc
const colors = {
	bkba: {
		50: '#FAFAFA',
		100: '#F5F5F5',
		200: '#F8FEF9',
		300: '#F0FFF4',
		400: '#8F3B89',
		500: '#1F6B3A',
		600: '#0F8445',
		700: '#025628',
		800: '#00330c',
		900: '#002a0a',
	},
};

export const theme = extendTheme({
	colors,
	config: {
		initialColorMode: 'light',
		useSystemColorMode: false,
	},
});
