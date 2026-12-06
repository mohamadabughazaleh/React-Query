import axios from "axios"
import { useQuery } from "@tanstack/react-query";
interface Post {
  id: number;
  title: string;
  status: string;
  topRate: boolean;
  createdAt: string;
  updatedAt: string;
  // topRate: boolean;
  // createdAt: string;
  // updatedAt: string;
}
export  const fetchPosts = async (selectedStatus: string, page: number): Promise<Post[]> => {
  const response = await axios.get("/api/posts", {
    params: {
      ...(selectedStatus !== "all" && { status: selectedStatus }),
      _page: page,
      _limit: 10,
    },
  });
  return response.data;
};
const useGetPosts = (status: string, page: number): { data?: Post[]; isLoading: boolean; error: unknown, isStale: boolean; refetch: () => void } => {
  return useQuery({
    queryKey: ["posts", status, page],
    queryFn: () => fetchPosts(status, page),
    staleTime: 1000 * 10, // 1 minute
    refetchInterval: 1000 * 10  , // 100 seconds
  });
}

export default useGetPosts