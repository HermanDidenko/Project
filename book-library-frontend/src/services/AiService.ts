import api from "../api/axios";

export const searchFreeBooks = async (query: string) => {
  const response = await api.get(`/ai/free-books?query=${encodeURIComponent(query)}`);
  return response.data;
};
