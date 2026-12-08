import api from "./api";

export async function sendRegisterData(userData) {
  try {
    const { data } = await api.post("/users/signup", userData);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function sendLoginData(userData) {
  try {
    const { data } = await api.post("/users/signin", userData);
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}

export async function getUserDataApi() {
  try {
    const { data } = await api.get("/users/profile-data");
    return data;
  } catch (err) {
    return err.response?.data || { success: false, message: err.message };
  }
}
