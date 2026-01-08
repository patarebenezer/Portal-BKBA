export interface Response<
	D = Record<string, string>,
	A = Record<string, string>,
	M = Record<string, string>
> {
	data: D;
	alert: A;
	meta: M;
}
