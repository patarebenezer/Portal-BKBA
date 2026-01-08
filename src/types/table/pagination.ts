export interface Pagination {
	itemCount?: number | null;
	totalItems?: number | null;
	totalPages?: number | null;
	previousPage?: number | null;
	currentPage?: number | null;
	nextPage?: number | null;
	lastPage?: number | null;
}
