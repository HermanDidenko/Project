import React, { useEffect, useState } from "react";
import type { Book, Publisher } from "../types";
import { publisherApi } from "../api/publisherApi";

type Props = {
  book: Book;
  onUpdate: (book: Book) => void;
  onCancel: () => void;
};

type FormState = {
  title: string;
  author: string;
  year: number;
  genre: string;
  pages: number;
  publisherId: number | "";
};

export default function EditBook({ book, onUpdate, onCancel }: Props) {
  const [form, setForm] = useState<FormState>({
    title: book.title,
    author: book.author,
    year: book.year,
    genre: book.genre,
    pages: book.pages,
    publisherId: book.publisherId ?? "",
  });

  const [publishers, setPublishers] = useState<Publisher[]>([]);
  const [loadingPub, setLoadingPub] = useState(false);

  /* ================= Sync if book changes ================= */
  useEffect(() => {
    setForm({
      title: book.title,
      author: book.author,
      year: book.year,
      genre: book.genre,
      pages: book.pages,
      publisherId: book.publisherId ?? "",
    });
  }, [book]);

  /* ================= Load publishers ================= */
  useEffect(() => {
    const load = async () => {
      try {
        setLoadingPub(true);
        // const list = await fetchPublishers();
        const { data } = await publisherApi.getAll();
        setPublishers(data);
      } catch (e) {
        console.error("Failed to load publishers:", e);
      } finally {
        setLoadingPub(false);
      }
    };

    load();
  }, []);

  /* ================= Handlers ================= */

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = e.target.value;

      setForm((prev) => ({
        ...prev,
        [field]:
          field === "year" || field === "pages"
            ? Number(value)
            : field === "publisherId"
            ? value === ""
              ? ""
              : Number(value)
            : value,
      }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onUpdate({
      ...book,
      ...form,
      publisherId: form.publisherId === "" ? null : form.publisherId,
    });
  };

  /* ================= UI ================= */

  return (
    <>
      <style>{`
        @keyframes abFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes abSlideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <div 
        className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-[4px] flex justify-center items-center z-[1000] animate-[abFadeIn_0.25s_ease]" 
      >
        <div
          className="bg-[rgba(243,212,199,0.15)] backdrop-blur-[10px] border border-[rgba(243,212,199,0.2)] rounded-[14px] p-[32px] w-[90%] max-w-[450px] shadow-[0_16px_40px_rgba(0,0,0,0.4)] relative box-border animate-[abSlideUp_0.3s_ease-out] text-[#e0e0e0]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="absolute top-[16px] right-[16px] bg-transparent border-none text-[1.25rem] leading-[1] text-[rgba(243,212,199,0.6)] cursor-pointer p-[8px] rounded-[8px] flex items-center justify-center transition-all duration-200 ease-in-out hover:bg-[rgba(243,212,199,0.1)] hover:text-[#fff]"
            onClick={onCancel}
            aria-label="Close modal"
          >
            ✕
          </button>

          <h2 className="m-0 mb-[24px] text-[1.5rem] font-semibold text-[rgba(243,212,199,0.9)] text-center">
            Edit Book
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
            <div className="flex flex-col">
              <input
                type="text"
                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder:text-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                value={form.title}
                onChange={handleChange("title")}
                placeholder="Title"
                required
              />
            </div>

            <div className="flex flex-col">
              <input
                type="text"
                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder:text-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                value={form.author}
                onChange={handleChange("author")}
                placeholder="Author"
                required
              />
            </div>

            <div className="flex flex-col">
              <input
                type="number"
                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder:text-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                value={form.year}
                onChange={handleChange("year")}
                placeholder="Year"
                required
              />
            </div>

            <div className="flex flex-col">
              <input
                type="text"
                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder:text-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                value={form.genre}
                onChange={handleChange("genre")}
                placeholder="Genre"
                required
              />
            </div>

            <div className="flex flex-col">
              <input
                type="number"
                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder:text-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                value={form.pages}
                onChange={handleChange("pages")}
                placeholder="Pages"
                required
              />
            </div>

            <div className="flex flex-col">
              <select
                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                value={form.publisherId}
                onChange={handleChange("publisherId")}
                disabled={loadingPub}
              >
                <option value="" className="bg-[#1e130d] text-[#fff]">— No Publisher —</option>
                {publishers.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#1e130d] text-[#fff]">
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-[12px] mt-[8px]">
              <button
                type="button"
                className="flex-1 px-[16px] py-[10px] rounded-[8px] text-[14px] font-semibold cursor-pointer border border-[rgba(243,212,199,0.3)] transition-all duration-300 ease-in-out bg-[rgba(243,212,199,0.1)] text-[#f3d4c7] backdrop-blur-[4px] hover:bg-[rgba(243,212,199,0.2)] hover:border-[rgba(243,212,199,0.5)] hover:text-[#fff] hover:-translate-y-[2px] hover:shadow-[0_4px_8px_rgba(0,0,0,0.2)] active:bg-[rgba(243,212,199,0.15)] active:translate-y-0"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex-1 px-[16px] py-[10px] rounded-[8px] text-[14px] font-semibold cursor-pointer border-none transition-all duration-300 ease-in-out bg-[#f28e67] text-[#fff] shadow-[0_2px_8px_rgba(0,0,0,0.15)] [&:hover:not(:disabled)]:bg-[#e07247] [&:hover:not(:disabled)]:-translate-y-[2px] [&:hover:not(:disabled)]:shadow-[0_4px_12px_rgba(242,142,103,0.3)] [&:active:not(:disabled)]:translate-y-0 [&:active:not(:disabled)]:shadow-[0_1px_4px_rgba(0,0,0,0.15)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
