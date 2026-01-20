import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../api/client";

export const useBlogs = () => {
    return useQuery({
        queryKey: ["blogs"],
        queryFn: async () => {
            const { data } = await apiClient.get("/blogs");
            return data;
        },
    });
};

export const useBlog = (id) => {
    return useQuery({
        queryKey: ["blogs", id],
        queryFn: async () => {
            if (!id) return null;
            const { data } = await apiClient.get(`/blogs/${id}`);
            return data;
        },
        enabled: !!id,
    });
};

export const useCreateBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newBlog) => {
            const { data } = await apiClient.post("/blogs", newBlog);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
        },
    });
};

export const useUpdateBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, data }) => {
            const { data: updatedBlog } = await apiClient.patch(`/blogs/${id}`, data);
            return updatedBlog;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
        },
    });
};
