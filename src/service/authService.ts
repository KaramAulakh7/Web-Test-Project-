import { GenericApi } from "../state/api";
import { setLogout, setToken, setUser } from "../state/slice/auth.slice";

// Common login handler
const onLoginStarted = async (
  _: unknown,
  { dispatch, queryFulfilled }: { dispatch: any; queryFulfilled: any }
) => {
  try {
    const { data } = await queryFulfilled;
    console.log(data, "the data in the query");
    console.log(data.data.session);

    dispatch(setToken(data.data.session.accessToken));
    dispatch(
      setUser({
        accessToken: data.data.session.accessToken,
        user: data.data,
      })
    );
  } catch (_error) {
    // toster.error(_error?.data?.message)
  }
};

// Extend GenericApi with authentication endpoints
export const authApi = GenericApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/login",
        method: "POST",
        body: values,
      }),
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),

    // Forgot Password
    forgotPassword: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/forgotPassword",
        method: "POST",
        body: values,
      }),
    }),

    // Update profile
    updateProfile: builder.mutation<any, { id: string; data: object }>({
      query: (values) => ({
        url: `users/${values.id}`,
        method: "PUT",
        body: values.data,
      }),
    }),

    // Register
    register: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/register/email",
        method: "POST",
        body: values,
      }),
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),

    // Verify OTP
    verifyCode: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/verifyOTP",
        method: "POST",
        body: values,
      }),
    }),

    // Resend OTP
    resendCode: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/resendOtp",
        method: "POST",
        body: values,
      }),
    }),

    // Register verify OTP
    registerVerifyCode: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/verify/OTP",
        method: "POST",
        body: values,
      }),
    }),

    // Reset Password
    resetPassword: builder.mutation<
      any,
      { id: string | undefined; values: any }
    >({
      query: ({ id, values }) => ({
        url: `auths/resetPassword/${id}`,
        method: "PUT",
        body: values,
      }),
    }),

    // Verify account
    verifyAccount: builder.mutation<any, any>({
      query: (values) => ({
        url: `auths/getOtp`,
        method: "POST",
        body: values,
      }),
    }),

    // Change password
    changePassword: builder.mutation<any, any>({
      query: (data) => ({
        url: `auths/updatePassword/${data.id}`,
        method: "PUT",
        body: data.values,
      }),
    }),

    // Logout
    logout: builder.mutation<any, any>({
      query: (userId) => ({
        url: `auths/logout/${userId}`,
        method: "PUT",
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(setLogout());
          setTimeout(() => {
            dispatch(GenericApi.util.resetApiState());
          }, 1000);
        } catch (error) {
          console.error(error);
        }
      },
    }),

    // Social Login
    socialLogin: builder.mutation<any, any>({
      query: (values) => ({
        url: "auths/socialLogin",
        method: "POST",
        body: values,
      }),
      onQueryStarted: onLoginStarted,
    }),
  }),
  overrideExisting: true,
});

// Export hooks from the extended API instance
export const {
  useLoginMutation,
  useRegisterVerifyCodeMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useSocialLoginMutation,
  useVerifyAccountMutation,
  useUpdateProfileMutation,
  useVerifyCodeMutation,
  useResendCodeMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useLogoutMutation,
} = authApi;








