import { ApiProperty } from "@nestjs/swagger";

export class HealthDto {
    @ApiProperty({ example: 'OK' })
    status: string;

    @ApiProperty({ example: 'NestJS type-safe API' })
    service: string;

    @ApiProperty({ example: '2024-06-01T12:00:00Z' })
    timestamp: Date;
}