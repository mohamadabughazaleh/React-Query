import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";

interface Post {
    id: number;
    title: string;
    body: string;
    status: string;
    topRate: boolean;
    createdAt: string;
    updatedAt: string;
}

export const fetchPost = async (id: string): Promise<Post> => {
    const response = await axios.get(`/api/posts/${id}`);
    return response.data;
};

const useGetPost = (id: string, paramType: string, paramkey: string) => {
    const queryClient = useQueryClient();
    let getChasedData: Post[] | undefined;
    if (paramType === "paginate") {
        getChasedData = queryClient.getQueryData<Post[]>(["posts", "all", +paramkey]);
    } else {
        getChasedData = queryClient.getQueryData<Post[]>(["posts", "search", +paramkey]);
    }
    return useQuery({
        queryKey: ["post", id],
        queryFn: () => fetchPost(id),
        initialData: () => {
            if (!getChasedData) {
                return undefined;
            } else {
                const result = getChasedData.find(post => post.id === +id);
                return result;
            }
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
};

export default useGetPost;