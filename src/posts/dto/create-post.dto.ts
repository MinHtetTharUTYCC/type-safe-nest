import { ApiProperty } from "@nestjs/swagger";

export class CreatePostDto {
    @ApiProperty({ example: 'How to use NestJS' })
    title: string;

    @ApiProperty({ example: 'Detailed content here...' })
    content: string;

    @ApiProperty({ example: 101 })
    authorId: number;

    @ApiProperty({ example: 'John Doe' })
    authorName: string;
}
