// import { API_URL } from "@env";
import axios from "axios";
import { getToken } from "../../utils/authStorage";

const URL = process.env.API_BASE_URL;

const client = axios.create({
  // baseURL: "http://localhost:4000",
  baseURL: URL,
});

client.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default client;
