import { AppAction, AppState } from "./appTypes";

export const initialState: AppState = {
    isLoggedIn: !!localStorage.getItem("jwt"),
    username: localStorage.getItem("username"),

    libraryMode: "personal",
    userRole: "reader",

    books: [],
    editingBook: null,

    searchTerm: "",
    sortOption: "",
    publisherIdFilter: "",
    myShelfOnly: false,

    showAddForm: false,
    isAiOpen: false,
    isSidebarOpen: false,
    favoriteOnly: false,
    page: 1,
};

export function appReducer(
    state: AppState,
    action: AppAction
): AppState {
    switch (action.type) {
        case "LOGIN":
            return {
                ...state,
                isLoggedIn: true,
                username: action.payload.username,
                userRole: action.payload.role as any,
            };

        case "LOGOUT":
            return {
                ...initialState,
                isLoggedIn: false,
                username: null,
                userRole: "reader",
            };

        case "UPDATE_ROLE":
            return {
                ...state,
                userRole: action.payload as any,
            };

        case "SET_BOOKS":
            return {
                ...state,
                books: action.payload,
            };

        case "SET_EDITING_BOOK":
            return {
                ...state,
                editingBook: action.payload,
            };

        case "SET_SEARCH":
            return {
                ...state,
                searchTerm: action.payload,
                page: 1,
            };

        case "SET_SORT":
            return {
                ...state,
                sortOption: action.payload,
                page: 1,
            };

        case "SET_PUBLISHER_FILTER":
            return {
                ...state,
                publisherIdFilter: action.payload,
                page: 1,
            };

        case "TOGGLE_ADD_FORM":
            return {
                ...state,
                showAddForm:
                    action.payload ?? !state.showAddForm,
            };

        case "TOGGLE_AI":
            return {
                ...state,
                isAiOpen:
                    action.payload ?? !state.isAiOpen,
            };

        case "TOGGLE_SIDEBAR":
            return {
                ...state,
                isSidebarOpen:
                    action.payload ?? !state.isSidebarOpen,
            };

        case "TOGGLE_FAVORITES":
            return { ...state, favoriteOnly: action.payload, page: 1 };

        case "TOGGLE_MY_SHELF":
            return { ...state, myShelfOnly: action.payload, page: 1 };

        case "SET_PAGE":
            return {
                ...state,
                page: action.payload,
            };

        default:
            return state;
    }
}
