import api from "./api";

export async function createPostApi(formData) {
  try {
    const { data } = await api.post("/posts", formData);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}
