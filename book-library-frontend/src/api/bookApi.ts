import axios from "./axios";
import type { Book } from "../types";

type PagedResult<T> = {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
};

export const bookApi = {
  getBooks: (params: {
    search?: string;
    sort?: string;
    page: number;
    pageSize: number;
    favoriteOnly?: boolean;
    myShelfOnly?: boolean;
    publisherId?: number;
  }) =>
    axios.get<PagedResult<Book>>("/books", { params }),

  addBook: (book: Partial<Book>) =>
    axios.post("/books", book),

  updateBook: (id: number, book: Partial<Book>) =>
    axios.put(`/books/${id}`, book),

  deleteBook: (id: number) =>
    axios.delete(`/books/${id}`),

  toggleFavorite: (id: number) =>
    axios.patch(`/books/${id}/favorite`),
};
