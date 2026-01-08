import { Alert } from '@/types/alert';
import { User } from '@/types/auth/user';

export interface LoginInfo {
	expiresIn: number;
	accessToken: string;
	user: User;
	status: number;
}

export interface LoginResponse {
	alert: Alert;
	data: LoginInfo;
}
