import { useToast, UseToastOptions } from '@chakra-ui/react';

export const baseSuccessToastOptions: UseToastOptions = {
	status: 'success',
	duration: 3000,
	isClosable: true,
	position: 'top-right',
};

export const baseErrorToastOptions: UseToastOptions = {
	status: 'error',
	duration: 8000,
	isClosable: true,
	position: 'top-right',
};

export const useClientToast = () => {
	const toast = useToast();

	const successToast = (options: UseToastOptions) => {
		toast({
			...baseSuccessToastOptions,
			...options,
		});
	};

	const errorToast = (options: UseToastOptions) => {
		toast({
			...baseErrorToastOptions,
			...options,
		});
	};

	return { errorToast, successToast };
};
