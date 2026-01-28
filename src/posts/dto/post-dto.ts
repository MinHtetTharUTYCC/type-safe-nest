import { ApiProperty } from '@nestjs/swagger';

export class PostDto {
    @ApiProperty({ example: 1 })
    id: number;

    @ApiProperty({ example: 'How to use NestJS' })
    title: string;

    @ApiProperty({ example: 'Detailed content here...' })
    content: string;

    @ApiProperty({ example: 101 })
    authorId: number;

    @ApiProperty({ example: 'John Doe' })
    authorName: string;

    @ApiProperty({ example: '2024-01-01T00:00:00Z' })
    createdAt: Date;

    @ApiProperty({ example: '2024-01-01T00:00:00Z' })
    updatedAt: Date;
}