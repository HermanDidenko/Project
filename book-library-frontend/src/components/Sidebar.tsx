import React from "react";

type Props = {
  onAddBookClick: () => void;
  onAddPublisherClick?: () => void;
  onToggleFavorites?: () => void;
  onLogout: () => void;
  onOpenAiFinder: () => void;
  onOpenAdminPanel?: () => void;
  onClose: () => void;
  isOpen: boolean;
  username?: string;
  isAdmin?: boolean;
  canAddBook?: boolean;
  canAddPublisher?: boolean;
  favoriteOnly?: boolean;
  myShelfOnly?: boolean;
  canEditOrDelete?: boolean;
};

export default function Sidebar({
  onAddBookClick,
  onAddPublisherClick,
  onToggleFavorites,
  onLogout,
  onOpenAiFinder,
  onOpenAdminPanel,
  isAdmin,
  canAddBook, 
  canAddPublisher,
  isOpen,
  onClose,
  username,
  favoriteOnly,
  myShelfOnly

}: Props) {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-[1999] backdrop-blur-[2px] transition-all duration-300 ease-in-out" onClick={onClose} />}

      <aside className={`fixed top-0 w-[240px] h-screen bg-gradient-to-br from-[#f3d4c7] to-[#e8c5b0] p-[20px] transition-[left] duration-[350ms] ease-in-out z-[2000] shadow-[4px_0_16px_rgba(0,0,0,0.15)] overflow-y-auto ${isOpen ? "left-0" : "-left-[260px]"}`}>
        <button className="bg-transparent border-none text-[24px] cursor-pointer float-right text-[#5a4a40] transition-all duration-300 ease-in-out p-[4px] rounded-[6px] hover:bg-[#5a4a40]/10 hover:rotate-90" onClick={onClose}>
          ✕
        </button>

        {username && (
          <div className="my-[20px] text-[16px] font-semibold text-[#4a3a30] clear-both">
            Welcome, {username} 👋
          </div>
        )}
        {canAddBook && (
          <button className="w-full mb-[12px] bg-gradient-to-br from-[#f28e67] to-[#e07247] p-[12px] font-semibold transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]" onClick={() => { onAddBookClick(); onClose() }}>➕ Add Book</button>
        )}
        {canAddPublisher && (
          <button className="w-full mb-[12px] bg-gradient-to-br from-[#f28e67] to-[#e07247] p-[12px] font-semibold transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]" onClick={() => { onAddPublisherClick?.(); onClose(); }}>
            ➕ Add Publisher
          </button>
        )}
        {onToggleFavorites && (
          <button className="w-full mb-[12px] bg-gradient-to-br from-[#f28e67] to-[#e07247] p-[12px] font-semibold transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]" onClick={() => { onToggleFavorites(); onClose(); }}>
            {favoriteOnly ? "❤️ Favorites" : "🤍 Favorites"}
          </button>
        )}
        <button className="w-full mb-[12px] bg-gradient-to-br from-[#f28e67] to-[#e07247] p-[12px] font-semibold transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]" onClick={onOpenAiFinder}>🤖 AI Book Finder</button>
        {isAdmin && (
          <button className="admin-nav-button w-full mb-[12px] bg-gradient-to-br from-[#f28e67] to-[#e07247] p-[12px] font-semibold transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]" onClick={() => { onOpenAdminPanel?.(); onClose(); }}>
            ⚙️ Admin Panel
          </button>
        )}

        <button onClick={onLogout} className="logout-btn w-full mb-[12px] bg-gradient-to-br from-[#f28e67] to-[#e07247] p-[12px] font-semibold transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
          Logout
        </button>
      </aside>
    </>
  );
}

