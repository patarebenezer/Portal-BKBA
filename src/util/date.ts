import { format, parseISO } from 'date-fns';

export const dateFromString = (value?: string): Date =>
	value ? (typeof value === 'string' ? parseISO(value) : value) : new Date();

export const formatDate = (
	formatDate: string,
	date?: string | Date | null
): string => {
	if (date === undefined || date === null) {
		return '';
	} else if (typeof date === 'string') {
		return format(parseISO(date), formatDate);
	} else {
		return format(date, formatDate);
	}
};
