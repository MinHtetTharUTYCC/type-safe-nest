import { ApiProperty } from "@nestjs/swagger";

export class MetaDto {
    @ApiProperty() page: number;
    @ApiProperty() limit: number;
    @ApiProperty() hasNext: boolean;
    @ApiProperty() totalPages: number;
    @ApiProperty() totalItems: number;
}

export class ApiResponseDto<T> {
    @ApiProperty() success: boolean;
    @ApiProperty() message: string;
    data: T | null; //no-api propterty cuz of generic type
    @ApiProperty({ nullable: true }) meta?: MetaDto | null;
}