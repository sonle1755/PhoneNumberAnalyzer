import {
  postLogin,
  postLogout,
  postRefresh,
  postRegister,
  getMe,
} from "@/client";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "@/client/types.gen";
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const { data, error } = await postLogin({ body: credentials });

    if (error || !data) {
      throw new Error("loginfailed");
    }
    return data;
  },

  logout: () => postLogout(),

  refresh: () => postRefresh().then((r) => r.data),

  register: (request: RegisterRequest) => postRegister({ body: request }),

  fetchCurrentUser: async () => {
    console.log("fetchCurrentUser");

    const { data, error } = await getMe();
    if (error || !data) {
      throw new Error("Not authenticated!");
    }
    return data;
  },
};
