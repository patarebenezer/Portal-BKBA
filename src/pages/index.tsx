import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Center,
	Flex,
	Heading,
	HStack,
	Icon,
	Image,
	Link,
	Stack,
	Text,
	useBoolean,
} from '@chakra-ui/react';
import { GetServerSidePropsContext } from 'next';
import { unstable_getServerSession } from 'next-auth';
import * as React from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiBriefcase, FiClipboard, FiFileText } from 'react-icons/fi';
import { HiArrowRight } from 'react-icons/hi';
import { IoLogoTwitter } from 'react-icons/io';
import { RiDashboardLine } from 'react-icons/ri';

import NonAuthBaseLayout from '@/components/layouts/non-auth/BaseLayout';

import { authOptions } from '@/pages/api/auth/[...nextauth]';
import { NextPageWithLayout } from '@/pages/page';

import { UserRole } from '@/types/auth/role';

/**
 * Home page component for the site
 *
 * @date 9/13/2022 - 1:56:34 PM
 * @returns {IndexPage}
 */
export const getServerSideProps = async (
	context: GetServerSidePropsContext
) => {
	const session = await unstable_getServerSession(
		context.req,
		context.res,
		authOptions
	);

	const role = session?.user?.kode_role;

	const returnObject = {
		redirect: {
			destination: '/',
			permanent: false,
		},
	};

	switch (role) {
		case UserRole.Madrasah:
			returnObject.redirect.destination = '/madrasah';
			return returnObject;

		case UserRole.Admin:
			returnObject.redirect.destination = '/admin';
			return returnObject;

		case UserRole.AdminPusat:
			returnObject.redirect.destination = '/pusat';
			return returnObject;

		case UserRole.AdminKabko:
			returnObject.redirect.destination = '/kabko';
			return returnObject;

		case UserRole.AdminProvinsi:
			returnObject.redirect.destination = '/provinsi';
			return returnObject;

		case UserRole.Pemeriksa:
			returnObject.redirect.destination = '/pemeriksa';
			return returnObject;

		case UserRole.Konsultan:
		case UserRole.KonsultanUtama:
			returnObject.redirect.destination = '/konsultan';
			return returnObject;

		default:
			break;
	}
	return {
		props: {},
	};
};
const IndexPage: NextPageWithLayout = () => {
	const [flagDashboard, setFlagDashboard] = useBoolean();
	const [flagSeleksi, setFlagSeleksi] = useBoolean();
	const [flagDokumen, setFlagDokumen] = useBoolean();
	const [flagPelaporan, setFlagPelaporan] = useBoolean();
	return (
		<Flex w="100%" h="full" bg="white" flexDirection="column">
			<Flex
				display="block"
				h={{ base: '250px', md: '620px' }}
				w="full"
				flexDir="column"
				color="white"
				justifyContent="space-between"
				position="relative"
				_before={{
					content: `""`,
					bgImage: 'url(/images/home-background.png)',
					bgSize: 'cover',
					bgPosition: 'center',
					position: 'absolute',
					backgroundColor: 'bkba.600',
					top: 0,
					left: 0,
					bottom: 0,
					right: 0,
					height: '85%',
					width: '100%',
					objectFit: 'cover',
					zIndex: 10,
					borderBottomRadius: '28px',
				}}
			>
				<Flex flexDirection="column" w="full" h="full">
					<Center alignItems="center" zIndex={20}>
						<Flex
							alignItems="center"
							borderBottomRadius="16px"
							justifyContent="center"
							h="64px"
							px="34px"
							bg="white"
						>
							<Image
								src="/images/bkba-logo.svg"
								width={300}
								height={300}
								alt="Logo"
							/>
						</Flex>
					</Center>
					<Stack mt={{ base: '26px', sm: '26px', md: '90px' }} zIndex={20}>
						<Stack textAlign="center" spacing={-1}>
							<Text fontSize={{ base: '20px', md: '40px' }} fontWeight={600}>
								Portal BKBA
							</Text>
							<Text fontSize={{ base: '18px', md: '32px' }} fontWeight={500}>
								(Bantuan Kinerja & Bantuan Afirmasi)
							</Text>
							<Text
								fontSize={{ base: '18px', md: '32px' }}
								opacity="80%"
								fontWeight={400}
							>
								Kementerian Agama RI
							</Text>
						</Stack>
					</Stack>
				</Flex>
			</Flex>
			<Center
				alignItems="center"
				flexDir={{ base: 'column', md: 'row' }}
				gap={6}
				zIndex={20}
				px="6%"
				mt={{ base: 0, md: '-205px' }}
			>
				<Card
					bg="white"
					size="sm"
					p={{ base: 1, md: 3 }}
					transition="all 0.5s"
					w="full"
					h={{ base: '200px', md: '224px' }}
					border="5px solid white"
					onMouseEnter={setFlagSeleksi.on}
					onMouseLeave={setFlagSeleksi.off}
					_hover={{
						bg: 'bkba.600',
						color: 'white',
					}}
				>
					<CardHeader py={2}>
						<Icon
							as={FiClipboard}
							boxSize={6}
							color={flagSeleksi ? 'white' : 'gray.600'}
						/>
						<Heading size="sm">Seleksi BKBA</Heading>
					</CardHeader>
					<CardBody py={0}>
						<Text fontSize="xs">
							Link yang digunakan oleh Petugas Visitasi/Asesor BKBA untuk
							pelaksanaan visitasi dan verifikasi madrasah calon penerima dana
							BKBA.
						</Text>
					</CardBody>
					<CardFooter pb={1}>
						<Link isExternal href="https://appmadrasah.kemenag.go.id/bkba/">
							<Button
								size="xs"
								px={0}
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								fontWeight="normal"
							>
								MASUK APLIKASI
								<Icon
									as={HiArrowRight}
									color={flagSeleksi ? 'yellow' : 'black'}
									ml="2"
									_hover={{
										ml: '4',
									}}
								/>
							</Button>
						</Link>
					</CardFooter>
				</Card>
				<Card
					bg="white"
					size="sm"
					p={{ base: 1, md: 3 }}
					transition="all 0.5s"
					w="full"
					h={{ base: '200px', md: '224px' }}
					border="5px solid white"
					onMouseEnter={setFlagDokumen.on}
					onMouseLeave={setFlagDokumen.off}
					_hover={{
						bg: 'bkba.600',
						color: 'white',
					}}
				>
					<CardHeader py={2}>
						<Icon
							as={FiFileText}
							boxSize={6}
							color={flagDokumen ? 'white' : 'gray.600'}
						/>
						<Heading size="sm">Dokumen Pencairan BKBA</Heading>
					</CardHeader>
					<CardBody py={0}>
						<Text fontSize="xs">
							Link yang digunakan madrasah penerima dana BKBA sebagai syarat
							untuk melakukan pencairan dana bantuan.
						</Text>
					</CardBody>
					<CardFooter pb={1}>
						<Link isExternal href="https://bos.kemenag.go.id/login">
							<Button
								size="xs"
								px={0}
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								fontWeight="normal"
							>
								MASUK APLIKASI
								<Icon
									as={HiArrowRight}
									color={flagDokumen ? 'yellow' : 'black'}
									ml="2"
									_hover={{
										ml: '4',
									}}
								/>
							</Button>
						</Link>
					</CardFooter>
				</Card>
				<Card
					bg="white"
					size="sm"
					p={{ base: 1, md: 3 }}
					transition="all 0.5s"
					w="full"
					h={{ base: '200px', md: '224px' }}
					border="5px solid white"
					onMouseEnter={setFlagPelaporan.on}
					onMouseLeave={setFlagPelaporan.off}
					_hover={{
						bg: 'bkba.600',
						color: 'white',
					}}
				>
					<CardHeader py={2}>
						<Icon
							as={FiBriefcase}
							boxSize={6}
							color={flagPelaporan ? 'white' : 'gray.600'}
						/>
						<Heading size="sm">Pelaporan Realisasi BKBA</Heading>
					</CardHeader>
					<CardBody py={0}>
						<Text fontSize="xs">
							Link yang digunakan oleh madrasah penerima dana BKBA untuk unggah
							segenap dokumen terkait pelaporan.
						</Text>
					</CardBody>
					<CardFooter pb={1}>
						<Link isExternal href="/login">
							<Button
								size="xs"
								px={0}
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								fontWeight="normal"
							>
								MASUK APLIKASI
								<Icon
									as={HiArrowRight}
									color={flagPelaporan ? 'yellow' : 'black'}
									ml="2"
									_hover={{
										ml: '4',
									}}
								/>
							</Button>
						</Link>
					</CardFooter>
				</Card>
				<Card
					bg="white"
					size="sm"
					p={{ base: 1, md: 3 }}
					transition="all 0.5s"
					w="full"
					h={{ base: '200px', md: '224px' }}
					border="5px solid white"
					onMouseEnter={setFlagDashboard.on}
					onMouseLeave={setFlagDashboard.off}
					_hover={{
						bg: 'bkba.600',
						transition: 'all 0.3s',
						color: 'white',
					}}
				>
					<CardHeader py={2}>
						<Icon
							as={RiDashboardLine}
							boxSize={6}
							color={flagDashboard ? 'white' : 'gray.600'}
						/>
						<Heading size="sm">Dashboard BKBA</Heading>
					</CardHeader>
					<CardBody py={0}>
						<Text fontSize="xs">
							Link yang digunakan untuk menampilkan informasi mengenai dana
							anggaran dan realisasi dari tiap madrasah yang mendapatkan dana
							BKBA.
						</Text>
					</CardBody>
					<CardFooter pb={1}>
						<Link isExternal href="https://bos.kemenag.go.id/login">
							<Button
								size="xs"
								px={0}
								bg="transparent"
								_hover={{ bg: 'transparent' }}
								fontWeight="normal"
							>
								MASUK APLIKASI
								<Icon
									as={HiArrowRight}
									color={flagDashboard ? 'yellow' : 'black'}
									ml="2"
									_hover={{
										ml: '4',
									}}
								/>
							</Button>
						</Link>
					</CardFooter>
				</Card>
			</Center>
			<Center bg="white" h="148px" w="full" px="6%">
				<Flex
					alignItems="center"
					py={{ base: 4, md: 0 }}
					alignContent="center"
					justifyContent="space-between"
					flexDirection={{ base: 'column', md: 'row' }}
					gap={{ base: 2, md: 5 }}
					w={{ base: 'full', md: 'full', lg: 'full' }}
				>
					<Text fontSize="sm" fontWeight={600}>
						&copy; Copyright Kementrian Agama RI 2023
					</Text>

					<HStack spacing={8}>
						<Link href="https://twitter.com/MadrasahReform" isExternal>
							<Icon as={IoLogoTwitter} boxSize={6} />
						</Link>
						<Link href="https://www.instagram.com/madrasahreform/" isExternal>
							<Icon as={FaInstagram} boxSize={6} />
						</Link>
						<Link
							href="https://www.facebook.com/MadrasahQualityReform"
							isExternal
						>
							<Icon as={FaFacebook} boxSize={6} />
						</Link>
						<Link href="https://wa.me/081119686999" isExternal>
							<Icon as={FaWhatsapp} boxSize={6} />
						</Link>
					</HStack>
				</Flex>
			</Center>
		</Flex>
	);
};

export default IndexPage;

IndexPage.getLayout = (page) => {
	return <NonAuthBaseLayout pageTitle="BKBA">{page}</NonAuthBaseLayout>;
};
