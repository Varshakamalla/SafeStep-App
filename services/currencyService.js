// import api from "./api";

// export const detectCurrency = async (imageUri) => {
//   const formData = new FormData();

//   formData.append("file", {
//     uri: imageUri,
//     name: "currency.jpg",
//     type: "image/jpeg",
//   });

//   const res = await api.post("/detect-currency", formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });

//   return res.data;
// };

import axios from "axios";

const API_URL = "http://192.168.0.103:8000";

export const detectCurrency = async (uri) => {
  const formData = new FormData();

  formData.append("file", {
    uri,
    name: "currency.jpg",
    type: "image/jpeg",
  });

  const res = await axios.post(
    `${API_URL}/detect-currency`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return res.data;
};