import { createApi, fetchBaseQuery, type BaseQueryApi } from "@reduxjs/toolkit/query";
import { setLogout } from "./slice/auth.slice";
import { toast } from "react-toastify";

// import { toast } from "sonner";

const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_URL}` + `${import.meta.env.VITE_API_VERSION}`,
  prepareHeaders: (
    headers: Headers,
    api: Pick<
      BaseQueryApi,
      "getState" | "endpoint" | "extra" | "type" | "forced"
    >
  ): Headers => {
    const token = (api.getState() as AuthState).auth.token;
    console.log(token, "the Token in Generic Api");
    if (token) {

      console.log(token);
      headers.set("Authorization", `Bearer ${token}`);
      // headers.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    }
    return headers;
  },
  timeout: 40000,
});
const baseQueryInterceptor = async (args: any, api: any, options: any) => {
  const location = window.location.href;
  const segments = location.split('/').filter(Boolean);
  const secondLast = segments[segments.length - 2];
  const result = await baseQuery(args, api, options);
  if (result.error?.status == 401) {
    api.dispatch(setLogout());
  }
  if (result.error?.status == 403) {
    api.dispatch(setLogout());
  }
  if ((result?.data as { isSuccess: boolean })?.isSuccess) {
    //  toast.success((result.error?.data as { message: string }).message);
  } else if (result?.error?.data) {
    if (secondLast === "patients") return null
    toast.error((result.error?.data as { message: string }).message);
  } else {
    toast.error((result.data as { message: string }).message);
  }
  return result;
};
export const GenericApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryInterceptor,
  endpoints: () => ({}),
  tagTypes: [
    "Auth",
  ],
});
type AuthState = {
  auth: {
    token: string;
  };
};
