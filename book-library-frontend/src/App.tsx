import React, { useContext, useCallback, useEffect, useState } from "react";
import { AppContext } from "./state/AppContext";
import { useToast } from "./state/ToastContext";
import { bookApi } from "./api/bookApi";
import { publisherApi } from "./api/publisherApi";
import { getRoleFromToken } from "./utils/jwtHelper";
import axios from "axios";
import { setAuthToken } from "./api/axios";

import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import EditBook from "./components/EditBook";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";
import Register from "./components/Register";
import AiBookFinderModal from "./components/AiBookFinderModal";
import AddPublisher from "./components/AddPublisher";
import SearchBar from "./components/SearchBar";
import ConfirmModal from "./components/ui/ConfirmModal";
import UserManagement from "./components/UserManagement";
import { Button } from "./components/ui/button";

const PAGE_SIZE = 8;

export default function App() {
  const { state, dispatch } = useContext(AppContext);
  const { showToast } = useToast();

  const {
    isLoggedIn, username, books, editingBook, searchTerm,
    sortOption, publisherIdFilter, showAddForm, page,
    isAiOpen, isSidebarOpen, favoriteOnly, myShelfOnly
  } = state;

  const [showRegister, setShowRegister] = useState(false);
  const [showAddPublisher, setShowAddPublisher] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [publishers, setPublishers] = useState<{ id: number; name: string }[]>([]);
  const [bookToDelete, setBookToDelete] = useState<number | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const userRole = getRoleFromToken();
  const isAdmin = userRole.toLowerCase() === "admin";
  const canEditOrDelete = userRole.toLowerCase() === "editor" || isAdmin;

  const handleLogout = () => {
    localStorage.clear();
    setAuthToken(null);
    setTotalCount(0);
    setShowAdminPanel(false);
    setShowAddPublisher(false);
    setShowRegister(false);
    setBookToDelete(null);
    dispatch({ type: "LOGOUT" });
  };
  const handleClearFilters = () => {
    dispatch({ type: "SET_SEARCH", payload: "" });
    dispatch({ type: "SET_SORT", payload: "" });
    dispatch({ type: "SET_PUBLISHER_FILTER", payload: "" });
    dispatch({ type: "SET_PAGE", payload: 1 });
    fetchBooks();
  };
  const fetchBooks = useCallback(async () => {
    if (!isLoggedIn) return;
    try {
      const { data } = await bookApi.getBooks({
        search: searchTerm || undefined,
        sort: sortOption || undefined,
        page,
        pageSize: PAGE_SIZE,
        publisherId: publisherIdFilter || undefined,
        favoriteOnly: favoriteOnly || undefined,
        myShelfOnly: myShelfOnly || undefined,
      });
      dispatch({ type: "SET_BOOKS", payload: data.items });
      setTotalCount(data.totalCount ?? 0);
    } catch {
      showToast("Failed to load books", "error");
    }
  }, [isLoggedIn, searchTerm, sortOption, page, publisherIdFilter, favoriteOnly, myShelfOnly, dispatch, showToast]);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  useEffect(() => {
    if (isLoggedIn) {
      publisherApi.getAll()
        .then((res) => setPublishers(res.data))
        .catch(() => console.error("Failed to load publishers"));
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return showRegister ? (
      <Register onRegisterSuccess={() => setShowRegister(false)} onBackToLogin={() => setShowRegister(false)} />
    ) : (
      <Login
        onShowRegister={() => setShowRegister(true)}
        onLogin={() => {
          const token = localStorage.getItem("jwt");
          const role = getRoleFromToken(token);
          const username = localStorage.getItem("username") || "";
          dispatch({ type: "LOGIN", payload: { username, role } });
        }}
      />
    );
  }
  return (
    <div className="app-container">
      {!isSidebarOpen && (
        <button className="menu-btn" onClick={() => dispatch({ type: "TOGGLE_SIDEBAR", payload: true })}>=</button>
      )}

      <Sidebar
        isOpen={isSidebarOpen}
        username={username ?? undefined}
        isAdmin={isAdmin}
        onClose={() => dispatch({ type: "TOGGLE_SIDEBAR", payload: false })}
        onLogout={handleLogout}
        favoriteOnly={favoriteOnly}
        onToggleFavorites={() => dispatch({ type: "TOGGLE_FAVORITES", payload: !favoriteOnly })}
        canAddBook={canEditOrDelete}
        onOpenAiFinder={() => dispatch({ type: "TOGGLE_AI", payload: true })}
        onAddBookClick={() => dispatch({ type: "TOGGLE_ADD_FORM", payload: true })}
        onOpenAdminPanel={() => { setShowAdminPanel(true); dispatch({ type: "TOGGLE_SIDEBAR", payload: false }); }}
        onAddPublisherClick={() => setShowAddPublisher(true)}
        canAddPublisher={canEditOrDelete}
      />

      <main className="main-content">
        <h1 className="page-title">{myShelfOnly ? "My Shelf 📚" : "Global Library 🌍"}</h1>
        <div className="flex justify-center gap-3 mb-8">
          <button
            className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 backdrop-blur-md border ${!state.myShelfOnly
                ? "bg-[#f28e67] text-white border-[#f28e67] shadow-[0_4px_12px_rgba(242,142,103,0.3)]"
                : "bg-white/10 text-[#f3d4c7] border-white/20 hover:bg-white/20 hover:border-white/30"
              }`}
            onClick={() => {
              if (state.myShelfOnly) {
                dispatch({ type: "TOGGLE_MY_SHELF", payload: false });
                dispatch({ type: "TOGGLE_FAVORITES", payload: false });
              }
            }}
          >
            🌍 Global Catalog
          </button>

          <button
            className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 backdrop-blur-md border ${state.myShelfOnly
                ? "bg-[#f28e67] text-white border-[#f28e67] shadow-[0_4px_12px_rgba(242,142,103,0.3)]"
                : "bg-white/10 text-[#f3d4c7] border-white/20 hover:bg-white/20 hover:border-white/30"
              }`}
            onClick={() => {
              if (!state.myShelfOnly) {
                dispatch({ type: "TOGGLE_MY_SHELF", payload: true });
                dispatch({ type: "TOGGLE_FAVORITES", payload: false });
              }
            }}
          >
            📚 My Shelf
          </button>
        </div>

        <SearchBar publishers={publishers} onSearch={fetchBooks} onClearFilters={handleClearFilters} />

        {showAddForm && (
          <AddBook
            onBookAdded={() => { fetchBooks(); showToast("Book added", "success"); dispatch({ type: "TOGGLE_ADD_FORM", payload: false }); }}
            onClose={() => dispatch({ type: "TOGGLE_ADD_FORM", payload: false })}
          />
        )}

        <BookList
          books={books}
          isMyShelf={favoriteOnly} // Passing view mode
          onFavoriteToggled={() => fetchBooks()}
          onEdit={canEditOrDelete ? (book) => dispatch({ type: "SET_EDITING_BOOK", payload: book }) : undefined}
          onDelete={canEditOrDelete ? (id) => setBookToDelete(id) : undefined}
        />

        <div className="pagination flex items-center justify-center gap-4 mt-6">
          <Button variant="outline" onClick={() => dispatch({ type: "SET_PAGE", payload: page - 1 })} disabled={page <= 1}>← Prev</Button>
          <span>Page {page} of {Math.max(1, Math.ceil(totalCount / PAGE_SIZE))}</span>
          <Button variant="outline" onClick={() => dispatch({ type: "SET_PAGE", payload: page + 1 })} disabled={page >= Math.ceil(totalCount / PAGE_SIZE)}>Next →</Button>
        </div>
      </main>

      {editingBook && (
        <EditBook
          book={editingBook}
          onUpdate={async (b) => { await bookApi.updateBook(b.id, b); dispatch({ type: "SET_EDITING_BOOK", payload: null }); fetchBooks(); showToast("Updated", "success"); }}
          onCancel={() => dispatch({ type: "SET_EDITING_BOOK", payload: null })}
        />
      )}

      {bookToDelete !== null && (
        <ConfirmModal title="Delete" message="Are you sure?" onCancel={() => setBookToDelete(null)}
          onConfirm={async () => { await bookApi.deleteBook(bookToDelete); setBookToDelete(null); fetchBooks(); showToast("Deleted", "success"); }}
        />
      )}

      {showAdminPanel && (
        <UserManagement onClose={() => setShowAdminPanel(false)} />
      )}

      {isAiOpen && (
        <AiBookFinderModal isOpen={isAiOpen} onClose={() => dispatch({ type: "TOGGLE_AI", payload: false })} />
      )}

      {showAddPublisher && (
        <AddPublisher
          onAdd={async (name) => {
            try {
              await publisherApi.add(name);
              showToast("Publisher added", "success");
              setShowAddPublisher(false);
              // Refresh publishers list
              const res = await publisherApi.getAll();
              setPublishers(res.data);
            } catch (err: unknown) {
              let message = "Failed to add publisher";
              if (axios.isAxiosError(err)) {
                message = err.response?.data?.detail || message;
              } else if (err instanceof Error) {
                message = err.message || message;
              }
              showToast(message, "error");
            }
          }}
          onClose={() => setShowAddPublisher(false)}
        />
      )}
    </div>
  );
}