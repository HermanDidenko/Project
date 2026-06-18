import axios from "./axios";

export const authApi = {
  login: (username: string, password: string) =>
    axios.post("/auth/login", {
      userName: username,
      password,
    }),

  register: (username: string, password: string) =>
    axios.post("/auth/register", {
      userName: username,
      password,
    }),
};
