import { Injectable, NotFoundException } from '@nestjs/common';
import { PostDto } from './dto/post-dto';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';


interface Post {
    id: number;
    title: string;
    content: string;
    authorId: number;
    authorName: string;
    createdAt: Date;
    updatedAt: Date;
}

const allPosts: Post[] = [
    {
        id: 1,
        title: 'First Post',
        content: 'This is the first post.',
        authorId: 101,
        authorName: 'John Doe',
        createdAt: new Date('2024-01-01T10:00:00Z'),
        updatedAt: new Date('2024-01-02T12:00:00Z'),
    },
    {
        id: 2,
        title: 'Second Post',
        content: 'This is the second post.',
        authorId: 102,
        authorName: 'Jane Smith',
        createdAt: new Date('2024-02-01T11:00:00Z'),
        updatedAt: new Date('2024-02-02T13:00:00Z'),
    },
];

@Injectable()
export class PostsService {
    findAll() {
        const totalItems = allPosts.length;
        const totalPages = Math.ceil(totalItems / 10);

        return {
            data: allPosts,
            meta: {
                page: 1,
                limit: 10,
                hasNext: false,
                totalPages,
                totalItems,
            }
        };
    }

    findOne(id: number): PostDto {
        console.log("Finding post with id:", id, typeof id);
        const post = allPosts.find(post => post.id === id);
        if (!post) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        return post;
    }

    createPost(dto: CreatePostDto): PostDto {
        const newPost: Post = {
            id: allPosts.length + 1,
            ...dto,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        allPosts.push(newPost);
        return newPost;
    }

    updatePost(id: number, dto: Partial<UpdatePostDto>): PostDto {
        const postIndex = allPosts.findIndex(post => post.id === id);
        if (postIndex === -1) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        const updatedPost = { ...allPosts[postIndex], ...dto, updatedAt: new Date() };
        allPosts[postIndex] = updatedPost;
        return updatedPost;
    }

    deletePost(id: number) {
        const postIndex = allPosts.findIndex(post => post.id === id);
        if (postIndex === -1) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        allPosts.splice(postIndex, 1);

        return { id };
    }

}
