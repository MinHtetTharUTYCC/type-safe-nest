import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseInterceptors } from '@nestjs/common';
import { ApiBody, ApiExtraModels, ApiResponse } from '@nestjs/swagger';
import { SuccessResponseInterceptor } from 'src/common/interceptor/success-response.interceptor';
import { ApiResponseDto } from 'src/common/response/api-response';
import { PostDto } from './dto/post-dto';
import { PostsService } from './posts.service';
import { ApiTypeSafeResponse } from 'src/common/decorator/swagger-decorator';
import { CreatePostDto } from './dto/create-post.dto';
import { DeletePostDto } from './dto/delete-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { ResponseMessage } from 'src/common/decorator/response-message.decorator';
import { PaginatedResultDto } from 'src/common/dto/pagination.dto';

@Controller('posts')
@UseInterceptors(SuccessResponseInterceptor)
@ApiExtraModels(ApiResponseDto, PostDto, DeletePostDto, CreatePostDto, UpdatePostDto)
export class PostsController {

    constructor(private readonly postsService: PostsService) { }

    @Get()
    @ApiTypeSafeResponse(PostDto, true)
    findAll(): PaginatedResultDto<PostDto> {
        return this.postsService.findAll();
    }

    @Get(':id')
    @ApiTypeSafeResponse(PostDto)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.postsService.findOne(id);
    }

    @ApiResponse({
        status: 201,
        description: 'Post created successfully',
        type: ApiResponseDto,
    })
    @ApiBody({ type: CreatePostDto })
    @Post()
    @ApiTypeSafeResponse(PostDto)
    createPost(@Body() dto: CreatePostDto) {
        return this.postsService.createPost(dto);
    }

    @Put(':id')
    @ApiTypeSafeResponse(PostDto)
    updatePost(@Param('id', ParseIntPipe) id: number, @Body() updateData: Partial<PostDto>) {
        return this.postsService.updatePost(id, updateData);
    }

    @Delete(':id')
    @ApiTypeSafeResponse(DeletePostDto)
    @ResponseMessage("Post deleted successfully")
    deletePost(@Param('id', ParseIntPipe) id: number) {
        return this.postsService.deletePost(id);
    }
}
