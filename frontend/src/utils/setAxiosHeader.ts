import { AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
const apiKey = import.meta.env.VITE_API_KEY;

const setAxiosHeader = (
  config: InternalAxiosRequestConfig<unknown>
): InternalAxiosRequestConfig<unknown> => {
  (config.headers as AxiosHeaders)
    .set("Content-Type", "application/json")
    .set("Accept", "application/json")
    .set("Access-Control-Allow-Origin", "*")
    .set("API-KEY", apiKey);
  return config;
};

export default setAxiosHeader;
