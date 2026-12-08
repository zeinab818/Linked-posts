import api from "./api";

export function getAllPostsApi() {
  return api.get("/posts", {
    params: {
      limit: 55,
      sort: "-createdAt",
    },
  });
}

export function getSinglePostsApi(postId) {
  return api.get(`/posts/${postId}`);
}

export async function deletePostApi(postId) {
  try {
    const { data } = await api.delete(`/posts/${postId}`);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function updatePostApi(postId, formData) {
  try {
    const { data } = await api.put(`/posts/${postId}`, formData);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function toggleLikePostApi(postId) {
  try {
    const { data } = await api.put(`/posts/${postId}/like`);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}
