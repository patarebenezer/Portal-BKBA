import { CustomErrorParams, z } from 'zod';

export const typeOfFileValidation = (parameters?: CustomErrorParams) =>
	typeof window === 'undefined' ? z.any() : z.instanceof(File, parameters);
