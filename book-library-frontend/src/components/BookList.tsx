import React from "react";
import { bookApi } from "../api/bookApi";
import type { Book } from "../types";
import BookActions from "./BookActions";

type BookListProps = {
  books: Book[];
  isMyShelf: boolean; // New prop to identify current view
  onFavoriteToggled: () => void;
  onEdit?: (book: Book) => void;
  onDelete?: (id: number) => void;
};

export default function BookList({ books, isMyShelf, onFavoriteToggled, onEdit, onDelete }: BookListProps) {
  const handleToggle = async (id: number) => {
    try {
      await bookApi.toggleFavorite(id);
      onFavoriteToggled();
    } catch (err) {
      console.error("Action failed", err);
    }
  };

  if (!books.length) return <p className="text-center text-[#f3d4c7] mt-8 text-lg font-light">No books found in this section.</p>;

  return (
    <div className="book-list">
      {books.map((book) => (
        <div key={book.id} className="book-card flex flex-col h-full min-h-[400px]">
          {/* FAVORITE HEART */}
          {book.isOnShelf && (
            <button
              onClick={() => handleToggle(book.id)}
              className={`favorite-heart ${book.isFavorite ? "active" : ""}`}
            >
              {book.isFavorite ? "❤️" : "🤍"}
            </button>
          )}

          <h3 className="text-xl font-bold text-[#4a3a30] mb-3 leading-tight pr-8 line-clamp-2">{book.title}</h3>
          
          <div className="flex flex-col gap-1.5 text-sm text-[#4a3a30]/80 mb-5 flex-grow">
            {/* Informacje o książce (opis) z zabezpieczeniem line-clamp-3 w przypadku długich tekstów */}
            <div className="line-clamp-3">
              <p className="line-clamp-1"><strong className="text-[#a0573a]">Author:</strong> {book.author}</p>
              <p className="line-clamp-1"><strong className="text-[#a0573a]">Genre:</strong> {book.genre}</p>
              <p><strong className="text-[#a0573a]">Year:</strong> {book.year}</p>
              <p className="line-clamp-1"><strong className="text-[#a0573a]">Publisher:</strong> {book.publisherName}</p>
              {/* Fallback jeśli w przyszłości dodany zostanie obiekt description */}
              {(book as any).description && (
                <p className="mt-1"><strong className="text-[#a0573a]">Opis:</strong> {(book as any).description}</p>
              )}
            </div>
          </div>

          <div className="card-footer mt-auto pt-4 flex flex-wrap gap-2 justify-between items-center border-t border-[#d4a393]/30">

            {/* BUTTON: Only show in Global Catalog and if book is not on shelf */}
            {!isMyShelf && !book.isOnShelf && (
              <button onClick={() => handleToggle(book.id)} className="btn text-xs py-1.5 px-3">
                ➕ Add to My Shelf
              </button>
            )}

            {/* CHECKMARK: If we are in the global catalog but the book is already on the shelf */}
            {!isMyShelf && book.isOnShelf && (
              <div className="text-[#0e7539] font-bold text-xs py-1.5 px-3 bg-[#0e7539]/10 rounded-md">
                ✔️ On My Shelf
              </div>
            )}

            {/* EDIT/DELETE: Only show if handlers are provided (i.e. user has permissions) */}
            <div className="ml-auto">
              <BookActions
                onEdit={onEdit ? () => onEdit(book) : undefined}
                onDelete={onDelete ? () => onDelete(book.id) : undefined}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}