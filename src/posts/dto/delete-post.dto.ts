import { ApiProperty } from "@nestjs/swagger";

export class DeletePostDto {
    @ApiProperty({ example: 1 })
    id: number;

    @ApiProperty({ example: 'Post deleted successfully' })
    message: string;
}

