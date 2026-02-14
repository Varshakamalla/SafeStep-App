// // import AsyncStorage from "@react-native-async-storage/async-storage";
// // import api from "./api";

// // // SIGNUP
// // export const signupUser = async (data) => {
// //   const response = await api.post("/signup", data);
// //   return response.data;
// // };

// // // LOGIN
// // export const loginUser = async (data) => {
// //   const response = await api.post("/login", data);
// //   return response.data;
// // };

// // // GET CURRENT USER (SETTINGS)
// // export const getCurrentUser = async () => {
// //   const token = await AsyncStorage.getItem("token");

// //   const response = await api.get("/me", {
// //     headers: {
// //       Authorization: `Bearer ${token}`,
// //     },
// //   });

// //   return response.data;
// // };

// import axios from "axios";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// // 🔴 IMPORTANT: your backend mobile IP + PORT
// const API_URL = "http://192.168.0.163:8080";

// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 10000, // 10 seconds (VERY IMPORTANT)
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ---------------- SIGNUP ----------------
// export const signupUser = async (data) => {
//   console.log("SIGNUP REQUEST:", data);
//   const response = await api.post("/signup", data);
//   console.log("SIGNUP RESPONSE:", response.data);
//   return response.data;
// };

// // ---------------- LOGIN ----------------
// export const loginUser = async (data) => {
//   console.log("LOGIN REQUEST:", data);
//   const response = await api.post("/login", data);
//   console.log("LOGIN RESPONSE:", response.data);
//   return response.data;
// };

// // ---------------- GET CURRENT USER ----------------
// export const getCurrentUser = async () => {
//   const token = await AsyncStorage.getItem("token");

//   if (!token) {
//     throw new Error("No token found");
//   }

//   const response = await api.get("/me", {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   return response.data;
// };

// export default api;


import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "./api";

export const signupUser = async (data) => {
  const res = await api.post("/signup", data);
  return res.data;
};

export const loginUser = async (data) => {
  const res = await api.post("/login", data);
  return res.data;
};



export const getCurrentUser = async () => {
  const token = await AsyncStorage.getItem("token");
  const res = await api.get("/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// UPDATE USER
export const updateUser = async (data) => {
  const token = await AsyncStorage.getItem("token");
  const res = await api.put("/me/update", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// LOGOUT
export const logoutUser = async () => {
  await AsyncStorage.removeItem("token");
};