import axios from "./axios";

export type UserDto = {
  id: number;
  userName: string;
  role: "admin" | "editor" | "reader";
};

export const userApi = {
  getUsers: () =>
    axios.get<UserDto[]>("/users"),

  changeUserRole: (userId: number, newRole: string) =>
    axios.put(`/users/${userId}/role`, { role: newRole }),

  deleteUser: (userId: number) =>
    axios.delete(`/users/${userId}`),
};
