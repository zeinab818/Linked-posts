import api from "./api";

export function getUserPostsApi(userId) {
  return api.get(`/users/${userId}/posts`);
}

export async function UploadProfilePhotoApi(formData) {
  try {
    const { data } = await api.put("/users/upload-photo", formData);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function userChangePasswordApi({ oldPassword, newPassword }) {
  try {
    const { data } = await api.patch("/users/change-password", {
      password: oldPassword,
      newPassword,
    });
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}
