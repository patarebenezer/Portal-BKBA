import { createStandaloneToast } from '@chakra-ui/react';
import axios, { AxiosInstance } from 'axios';
import { signOut } from 'next-auth/react';

const { toast } = createStandaloneToast();

/**
 * Function for abstracting axios attaching the authorization on interceptors
 * got from next-auth getSession
 *
 * @author Indra Lukmana
 * @date 9/13/2022 - 1:55:42 PM
 *
 * @returns {AxiosInstance}
 */
const ApiClient = (): AxiosInstance => {
	const instance = axios.create();

	instance.interceptors.response.use(
		(response) => {
			return response;
		},
		(error) => {
			console.error(`error`, error);

			if (error?.response?.status === 401) {
				toast({
					status: 'warning',
					duration: 4000,
					isClosable: true,
					position: 'top-right',
					title: 'Logout',
					description: 'Sesi telah berakhir, silakan login kembali',
				});
				signOut({ callbackUrl: '/login' });
			}

			return Promise.reject(error);
		}
	);

	return instance;
};

const setClientToken = (instance: AxiosInstance, token: string) => {
	instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

const apiClientBKBA = ApiClient();

export { apiClientBKBA, setClientToken };
