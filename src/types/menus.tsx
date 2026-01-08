import { IconType } from 'react-icons';

export interface SidebarMenu {
	name: string;
	icon?: IconType;
	children?: SidebarMenu[];
	href?: string;
	path?: string;
}
