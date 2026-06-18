import { Book } from "../types";

export type LibraryMode = "public" | "personal";

export type AppState = {
    // auth
    isLoggedIn: boolean;
    username: string | null;

    // library mode
    libraryMode: LibraryMode;
    userRole: "reader" | "editor";

    // books
    books: Book[];
    editingBook: Book | null;

    // filters
    searchTerm: string;
    sortOption: string;
    publisherIdFilter: number | "";
    myShelfOnly: boolean;

    // ui
    showAddForm: boolean;
    isAiOpen: boolean;
    isSidebarOpen: boolean;
    favoriteOnly: boolean;
    page: number;
};
export type AppAction =
    | { type: "LOGIN"; payload: { username: string; role: string } }
    | { type: "LOGOUT" }
    | { type: "UPDATE_ROLE"; payload: string }
    | { type: "SET_BOOKS"; payload: Book[] }
    | { type: "SET_EDITING_BOOK"; payload: Book | null }
    | { type: "SET_SEARCH"; payload: string }
    | { type: "SET_SORT"; payload: string }
    | { type: "SET_PUBLISHER_FILTER"; payload: number | "" }
    | { type: "TOGGLE_ADD_FORM"; payload: boolean }
    | { type: "TOGGLE_AI"; payload: boolean }
    | { type: "TOGGLE_SIDEBAR"; payload: boolean }
    | { type: "TOGGLE_FAVORITES"; payload: boolean }
    | { type: "TOGGLE_MY_SHELF"; payload: boolean }
    | { type: "SET_PAGE"; payload: number };