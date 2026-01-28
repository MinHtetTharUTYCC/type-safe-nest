import createClient from "openapi-fetch";
import { paths } from "./common/generated-types";
import { get } from "http";

const client = createClient<paths>({ baseUrl: "http://localhost:3000", });

const getAllPosts = async () => {
    const { data, error } = await client.GET('/posts');
    if (data) {
        console.log("All Posts:", data);
    }
    if (error) {
        console.error("Error fetching all posts:", error);
    }

}

const getSinglePost = async (id: number) => {
    const { data, error } = await client.GET('/posts/{id}', {
        params: {
            path: { id }
        }
    });

    if (data) {
        console.log("Single Post:", data);
    }
    if (error) {
        console.error("Error fetching single post:", error);
    }
}
const deletePost = async (id: number) => {
    const { data, error } = await client.DELETE('/posts/{id}', {
        params: {
            path: { id }
        }
    });

    if (data) {
        console.log("Deleted Post:", data);
    }
    if (error) {
        console.error("Error deleting post:", error);
    }
}

async function run() {
    await getAllPosts();
    await getSinglePost(2);
    await deletePost(2);
}

run().catch((error) => console.error(error));

console.log("TEST CLIENT FINISHED===>>>");