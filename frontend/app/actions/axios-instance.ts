import axios from "axios";

const baseUrl = "http://localhost:3003/api/v1"; // change to env variable later

export const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

/*
http.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `Bearer sometoken`;
    return config;
  },
  (err) => {
    throw new Error(err);
   // some action 
  }
);
*/