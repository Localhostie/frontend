import { config } from "../config";
import { client } from "./generated/client.gen";

let getToken: (() => Promise<string | undefined>) | undefined;
export function setTokenProvider(fn: typeof getToken) {
  getToken = fn;
}

client.setConfig({ baseUrl: config.apiUrl });

client.interceptors.request.use(async (request) => {
  const token = await getToken?.();
  if (token) request.headers.set("Authorization", `Bearer ${token}`);
  return request;
});
