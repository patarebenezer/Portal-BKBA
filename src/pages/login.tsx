import {
	Box,
	Button,
	Center,
	Container,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	HStack,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Link,
	Spinner,
	Stack,
	Text,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { getSession, signIn, signOut } from 'next-auth/react';
import * as React from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { useForm } from 'react-hook-form';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import * as z from 'zod';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import NonAuthBaseLayout from '@/components/layouts/non-auth/BaseLayout';

import { NextPageWithLayout } from '@/pages/page';

import { UserRole } from '@/types/auth/role';

const LoginFormSchema = z.object({
	username: z.string().min(1, { message: 'Email wajib diisi' }),
	password: z.string().min(1, { message: 'Password wajib diisi' }),
	captcha: z
		.string()
		.min(1, { message: 'Silakan centang validasi pengguna terlebih dahulu' }),
});

type LoginFormData = z.infer<typeof LoginFormSchema>;

/**
 * Login Page
 * @author Noor Qidam
 *
 * @returns {*}
 */
const LoginPage: NextPageWithLayout = () => {
	const { errorToast } = useClientToast();
	const [showPassword, setShowPassword] = React.useState<boolean>(false);
	const router = useRouter();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
		setValue,
		setError,
		watch,
	} = useForm<LoginFormData>({
		resolver: zodResolver(LoginFormSchema),
	});

	const valueCaptcha = watch('captcha');

	const sitekey = '6LcrorIjAAAAAEiGTM8IPJNy5z1_hTEBr8OGoFgv';
	const handleChange = (value: string | null) => {
		setValue('captcha', value ?? '');
	};

	const onSubmit = handleSubmit(async (data: LoginFormData) => {
		if (!valueCaptcha) {
			return setError('captcha', { message: 'Silahkan Ceklist' });
		}

		const signInResponse = await signIn('credentials', {
			username: data.username,
			password: data.password,
			redirect: false,
		});

		if (signInResponse?.ok === false) {
			console.error(signInResponse);
			errorToast({
				title: 'Login gagal',
				description: 'Pastikan NIK dan password benar, silakan coba lagi',
			});
		}

		const session = await getSession();

		const role = session?.user?.kode_role ?? '';

		switch (role) {
			case UserRole.Madrasah:
				return await router.push('/madrasah');
			case UserRole.Admin:
				return await router.push('/admin');
			case UserRole.AdminPusat:
				return await router.push('/pusat');
			case UserRole.AdminKabko:
				return await router.push('/kabko');
			case UserRole.AdminProvinsi:
				return await router.push('/provinsi');
			case UserRole.Pemeriksa:
				return await router.push('/pemeriksa');
			case UserRole.Konsultan:
			case UserRole.KonsultanUtama:
				return await router.push('/konsultan');

			default:
				errorToast({
					title: 'Login gagal',
					description: `Role anda tidak didukung di BKBA. Role anda: ${role}`,
					duration: 5000,
				});
				signOut({ redirect: false });
				break;
		}
	});

	return (
		<Flex w="100%" minH="100vh" bg="white" flexDirection={['column', 'row']}>
			<Box w="full" h="100vh" alignItems="center">
				<Flex
					alignItems="center"
					w="full"
					h="64px"
					bg="white"
					borderBottomWidth="1px"
					borderBottomColor="gray.100"
					px="78px"
					py="19px"
				>
					<Link href="/">
						<Flex alignItems="center" justifyContent="center">
							<Image
								src="/images/bkba-logo.svg"
								width={300}
								height={300}
								alt="Logo"
							/>
						</Flex>
					</Link>
				</Flex>
				<Center h="70%">
					<Container w={{ md: '90%', lg: '55%', sm: '70%' }}>
						<Stack spacing={3}>
							<Flex flexDirection="column">
								<Text fontSize="24px" fontWeight={600}>
									Log in
								</Text>
								<Text fontSize="12px" fontWeight={400}>
									Selamat datang di Portal BKBA, silakan login menggunakan akun
									ERKAM bagi madrasah penerima BKBA.
								</Text>
							</Flex>
						</Stack>
						<Stack>
							<form onSubmit={onSubmit}>
								<VStack
									align="left"
									spacing={3}
									mt={{ base: '6', md: 'none', sm: 'none' }}
								>
									<FormControl isInvalid={!!errors.username}>
										<HStack>
											<FormLabel
												htmlFor="username"
												fontSize="13px"
												fontWeight={500}
											>
												Username
											</FormLabel>
											<Input
												focusBorderColor="bkba.600"
												placeholder="Masukkan NIK anda..."
												id="nik"
												{...register('username')}
											/>
										</HStack>
										<HStack ml={90}>
											<FormErrorMessage>
												{errors.username?.message}
											</FormErrorMessage>
										</HStack>
									</FormControl>

									<FormControl isInvalid={!!errors.password}>
										<HStack>
											<FormLabel
												htmlFor="password"
												fontSize="13"
												fontWeight={500}
											>
												Password
											</FormLabel>
											<InputGroup size="md">
												<Input
													type={showPassword ? 'text' : 'password'}
													focusBorderColor="bkba.600"
													placeholder="Masukkan password anda..."
													id="password"
													{...register('password')}
												/>
												<InputRightElement>
													<Icon
														as={
															showPassword
																? AiOutlineEyeInvisible
																: AiOutlineEye
														}
														color="gray.400"
														w="20px"
														h="20px"
														onClick={() => setShowPassword(!showPassword)}
													/>
												</InputRightElement>
											</InputGroup>
										</HStack>
										<HStack ml={90}>
											<FormErrorMessage>
												{errors.password?.message}
											</FormErrorMessage>
										</HStack>
									</FormControl>

									<Box border="1px solid" borderColor="gray.300" h="0.5" />
									<Flex justifyContent="flex-end">
										<ReCAPTCHA
											style={{ display: 'inline-block' }}
											sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_KEY || sitekey}
											onChange={handleChange}
										/>
									</Flex>
									<Box>
										<Text ml={70} color="red">
											{errors.captcha?.message}
										</Text>
									</Box>
									<Button
										w="full"
										type="submit"
										value="Login"
										bg="bkba.600"
										color="white"
										borderRadius={6}
										_hover={{
											bg: 'bkba.700',
										}}
										disabled={isSubmitting}
									>
										{isSubmitting ? <Spinner color="white" /> : 'Login'}
									</Button>
								</VStack>
							</form>
						</Stack>
					</Container>
				</Center>
			</Box>

			<Flex
				h={{ base: 'calc(100vh)', md: 'none', sm: 'none' }}
				display={{ base: 'none', md: 'block' }}
				w="full"
				flexDir="column"
				color="white"
				justifyContent="space-between"
				position="relative"
				backgroundColor="bkba.600"
				_before={{
					content: `""`,
					bgImage: 'url(/images/login-background.png)',
					bgSize: 'cover',
					bgPosition: 'center',
					position: 'absolute',
					top: 0,
					left: 0,
					bottom: 0,
					right: 0,
					height: '100%',
					width: '100%',
					objectFit: 'cover',
					zIndex: 10,
				}}
			>
				<Flex flexDirection="column" h="full">
					<Stack pt={200} flexGrow={1} zIndex={20}>
						<Stack textAlign="center" spacing={-1}>
							<Text fontSize="32px" fontWeight={600}>
								Portal BKBA
							</Text>
							<Text fontSize="28px" fontWeight={500}>
								(Bantuan Kinerja & Bantuan Afirmasi)
							</Text>
							<Text fontSize="18px" fontWeight={400}>
								Kementerian Agama RI
							</Text>
						</Stack>
					</Stack>
				</Flex>
			</Flex>
		</Flex>
	);
};

LoginPage.getLayout = (page) => {
	return <NonAuthBaseLayout pageTitle="Login">{page}</NonAuthBaseLayout>;
};
export default LoginPage;
export { getServerSideProps } from '@/pages/index';
