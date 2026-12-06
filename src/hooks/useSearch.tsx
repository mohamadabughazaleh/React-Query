
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
const searchPosts = async (query: string) => {
    const response = await axios.get("/api/posts", { params: { q: query } });
    return response.data;
};
const useSearch = (query: string) => {
    return useQuery({
        queryKey: ["posts", "search", query],
        queryFn: () => searchPosts(query),
        staleTime: 1000 * 60 * 5, // 5 minutes
        enabled: !!query, // only run the query if there is a search query
    });
};
export default useSearch;