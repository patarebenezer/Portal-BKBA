import { UserRole } from '@/types/auth/role';

export const madrasahAllowedRoles = [UserRole.Madrasah];

export const pemeriksaAllowedRoles = [UserRole.Pemeriksa];

export const adminAllowedRoles = [UserRole.Admin];

export const adminPusatAllowedRoles = [UserRole.AdminPusat];

export const adminKabkoAllowedRoles = [UserRole.AdminKabko];

export const adminProvinsiAllowedRoles = [UserRole.AdminProvinsi];

export const konsultanAllowedRoles = [
	UserRole.Konsultan,
	UserRole.KonsultanUtama,
];

export const checkRoles = ({
	defaultUserRole,
	rolesToCheck,
}: {
	defaultUserRole: UserRole;
	rolesToCheck: UserRole[];
}) => {
	return rolesToCheck.find((roleToCheck) => roleToCheck === defaultUserRole);
};

export const rolesRouteMap = [
	{ path: '/madrasah', roles: madrasahAllowedRoles },
	{ path: '/pemeriksa', roles: pemeriksaAllowedRoles },
	{ path: '/admin', roles: adminAllowedRoles },
	{ path: '/konsultan', roles: konsultanAllowedRoles },
	{ path: '/pusat', roles: adminPusatAllowedRoles },
	{ path: '/kabko', roles: adminKabkoAllowedRoles },
	{ path: '/provinsi', roles: adminProvinsiAllowedRoles },
];
