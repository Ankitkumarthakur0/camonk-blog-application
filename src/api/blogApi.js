import { apiClient } from "./client";

export const fetchBlogs = async () => {
  const { data } = await apiClient.get("/blogs");
  return data;
};

export const fetchBlogById = async (id) => {
  const { data } = await apiClient.get(`/blogs/${id}`);
  return data;
};

export const createBlog = async (blogData) => {
  const { data } = await apiClient.post("/blogs", blogData);
  return data;
};

export const updateBlog = async (id, blogData) => {
  const { data } = await apiClient.patch(`/blogs/${id}`, blogData);
  return data;
};

export const deleteBlog = async (id) => {
  await apiClient.delete(`/blogs/${id}`);
};
