export class PaginatedResultDto<T> {
    data: T[];
    meta: {
        totalPages: number;
        totalItems: number;
        limit: number;
        page: number;
        hasNext: boolean;
    };
}