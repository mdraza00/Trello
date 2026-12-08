import axios from "axios";

export const api = axios.create({
  baseURL: process.env.BUN_BACKEND_BASE_URL as string,
  withCredentials: true,
});
