import api from "./api";

export async function createCommentApi(postId, commentContent) {
  try {
    const formData = new FormData();
    formData.append("content", commentContent);

    const { data } = await api.post(`/posts/${postId}/comments`, formData);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function deleteCommentApi(postId, commentId) {
  try {
    const { data } = await api.delete(`/posts/${postId}/comments/${commentId}`);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function getPostCommentsApi(postId) {
  try {
    const { data } = await api.get(`/posts/${postId}/comments`);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function updateCommentApi(postId, commentId, commentContent) {
  try {
    const formData = new FormData();
    const content =
      typeof commentContent === "string"
        ? commentContent
        : commentContent?.content || "";
    formData.append("content", content);

    const { data } = await api.put(
      `/posts/${postId}/comments/${commentId}`,
      formData
    );
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}
