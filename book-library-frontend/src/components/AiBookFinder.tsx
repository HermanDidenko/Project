import React, { useState, useContext } from"react";
import axios from "axios";
import { searchFreeBooks } from"../services/AiService";
import { searchBuyBooks } from"../services/BuyBookService";
import { fetchBookCover } from"../services/GoogleBooksService";
import { bookApi } from"../api/bookApi";
import { AppContext } from"../state/AppContext";

type FreeBook = {
  title: string;
  author: string;
  genre: string;
  publisher: string;
  year: number;
  pages: number;
  link: string;
  cover?: string | null;
};

type BuyBook = {
  title: string;
  author: string;
  price: string;
  store: string;
  storeLink: string;
  rating?: string;
  genre?: string;
  publisher?: string;
  year?: number;
  cover?: string | null;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const AiBookFinder: React.FC<Props> = ({ isOpen, onClose }) => {
  const { state } = useContext(AppContext);
  const canAddBooks = state.userRole !=="reader";

  const [tab, setTab] = useState<"free" |"buy">("free");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [freeBooks, setFreeBooks] = useState<FreeBook[]>([]);
  const [buyBooks, setBuyBooks] = useState<BuyBook[]>([]);
  const [rawResponse, setRawResponse] = useState<string>("");
  const [addedBooks, setAddedBooks] = useState<Set<string>>(new Set());

  const getErrorMessage = (err: unknown) => {
    if (axios.isAxiosError(err)) {
      return (
        err.response?.data?.detail ||
        err.message ||
        "AI request failed"
      );
    }
    if (err instanceof Error) {
      return err.message;
    }
    return "AI request failed";
  };

  // PARSERS
  const extractUrlFromLine = (line: string): string => {
    // Extract URL/link from line using regex
    let urlMatch = line.match(/(https?:\/\/[^\s|]+)/);
    if (!urlMatch) {
      // Try without protocol (just domain)
      urlMatch = line.match(/([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[^\s|]*)/);
    }
    
    if (urlMatch) {
      let url = urlMatch[1].trim();
      // Remove trailing punctuation
      url = url.replace(/[.,;:)}\]]+$/, '');
      // Add https:// if no protocol
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
      return url;
    }
    return"";
  };

  const parseFreeBooks = (text: string): FreeBook[] => {
    // format: Title | Author | Genre | Publisher | Year | Pages | Link
    return text
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.includes("|") && l.length > 5)
      .map((line) => {
        const parts = line.split("|").map((p) => p.trim());
        // Try to extract URL from entire line, fallback to parts[6]
        const link = extractUrlFromLine(line) || parts[6] ||"";
        const pagesNum = Number(parts[5]);
        return {
          title: parts[0] ||"Unknown Title",
          author: parts[1] ||"Unknown Author",
          genre: parts[2] ||"Unknown Genre",
          publisher: parts[3] ||"Unknown Publisher",
          year: Number(parts[4]) || 0,
          pages: isNaN(pagesNum) || pagesNum < 1 ? 200 : pagesNum, // Default to 200 if invalid
          link: link,
        };
      });
  };

  const parseBuyBooks = (text: string): BuyBook[] => {
    // format: Title | Author | Price | Store | StoreLink | Rating | Genre | Publisher | Year
    return text
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.includes("|") && l.length > 5)
      .map((line) => {
        const p = line.split("|").map((x) => x.trim());
        // Try to extract URL from entire line, fallback to parts[4]
        const storeLink = extractUrlFromLine(line) || p[4] ||"";
        return {
          title: p[0] ||"Unknown Title",
          author: p[1] ||"Unknown Author",
          price: p[2] ||"—",
          store: p[3] ||"Unknown Store",
          storeLink: storeLink,
          rating: p[5] || undefined,
          genre: p[6] || undefined,
          publisher: p[7] || undefined,
          year: Number(p[8]) || undefined,
        };
      });
  };

  // SEARCH HANDLERS
  const handleSearchFree = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setFreeBooks([]);
    setRawResponse("");
    try {
      const resp = await searchFreeBooks(query);
      // resp may be raw string or object with choices
      const text =
        resp?.choices?.[0]?.message?.content ||
        resp?.choices?.[0]?.text ||
        (typeof resp ==="string" ? resp : JSON.stringify(resp));
      setRawResponse(text);
      const parsed = parseFreeBooks(text);

      // fetch covers in parallel (but sequential to avoid rate issues)
      for (const b of parsed) {
        try {
          b.cover = await fetchBookCover(b.title, b.author);
          await new Promise(resolve => setTimeout(resolve, 500)); // Rate limiting delay
        } catch {
          b.cover = undefined;
        }
      }

      setFreeBooks(parsed);
    } catch (err: unknown) {
      console.error("Free search error", err);
      const message = getErrorMessage(err);
      setRawResponse(message);
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchBuy = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setBuyBooks([]);
    setRawResponse("");
    try {
      const resp = await searchBuyBooks(query);
      const text =
        resp?.choices?.[0]?.message?.content ||
        resp?.choices?.[0]?.text ||
        (typeof resp ==="string" ? resp : JSON.stringify(resp));
      setRawResponse(text);
      const parsed = parseBuyBooks(text);

      for (const b of parsed) {
        try {
          b.cover = await fetchBookCover(b.title, b.author);
          await new Promise(resolve => setTimeout(resolve, 500)); // Rate limiting delay
        } catch {
          b.cover = undefined;
        }
      }

      setBuyBooks(parsed);
    } catch (err: unknown) {
      console.error("Buy search error", err);
      const message = getErrorMessage(err);
      setRawResponse(message);
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  // ADD TO LIBRARY (simple)
  const addToLibrary = async (item: FreeBook | BuyBook, showSuccess = true) => {
    let year = (item as any).year || 2024;
    if (year < 1000 || year > 2100) year = 2024;

    let genreStr = ((item as any).genre ||"AI Suggestion").substring(0, 50);
    let titleStr = (item.title ||"Unknown Title").substring(0, 200);
    let authorStr = (item.author ||"Unknown Author").substring(0, 100);

    const payload: any = {
      title: titleStr,
      author: authorStr,
      year: year,
      genre: genreStr,
      pages: (item as any).pages || 200,
      isFavorite: false,
      publisherId: null,
    };

    try {
      await bookApi.addBook(payload);
      setAddedBooks(prev => new Set(prev).add(item.title));
      if (showSuccess) {
        alert(`"${item.title}" added to library!`);
      }
      return true;
    } catch (err: any) {
      console.error("Add to library error", err);
      alert(err?.response?.data?.title ||"Failed to add book");
      return false;
    }
  };

  // ADD TO LIBRARY AND THEN GO TO STORE
  const addAndGoBuy = async (item: BuyBook) => {
    const success = await addToLibrary(item, false);
    if (success) {
      alert(`"${item.title}" added to library!`);
      if (item.storeLink) {
        window.open(item.storeLink,"_blank");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <h2 className="text-center font-bold mb-[15px]">AI Book Finder</h2>
      <p className="text-[#666] text-[14px] italic text-center mb-[15px] -mt-[5px]">
        {tab ==="free"
          ?"Wpisz tytuł książki, która Ci się podobała, a nasz agent AI znajdzie dla Ciebie podobną pozycję!"
          :"Wpisz tytuł książki, którą chciałbyś kupić."}
      </p>

        <div className="inline-flex gap-[10px] mb-[20px] pb-[16px] border-b-[2px] border-b-[rgba(255,255,255,0.1)]">
          <button
            className={` py-[10px] px-[18px] bg-[rgba(255,255,255,0.08)] text-[#a0a0a0] cursor-pointer rounded-[8px] font-semibold text-[14px] transition-all duration-300 ease-in-out border border-transparent hover:bg-[rgba(255,255,255,0.12)] hover:text-[#d0d0d0]  ${tab ==="free" ?"active" :""}`}
            onClick={() => setTab("free")}
          >
            Free Books
          </button>
          <button
            className={` py-[10px] px-[18px] bg-[rgba(255,255,255,0.08)] text-[#a0a0a0] cursor-pointer rounded-[8px] font-semibold text-[14px] transition-all duration-300 ease-in-out border border-transparent hover:bg-[rgba(255,255,255,0.12)] hover:text-[#d0d0d0]  ${tab ==="buy" ?"active" :""}`}
            onClick={() => setTab("buy")}
          >
            Buy Books
          </button>
        </div>

        <div className="flex gap-[12px] my-[16px] mb-[24px]">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              tab ==="free"
                ?"Search free/readable books (topic, title, author)..."
                :"Search books to buy (title, author, store)..."
            }
            className="flex-1 py-[12px] px-[16px] rounded-[10px] bg-[rgba(255,255,255,0.08)] text-[#fff] border border-[rgba(255,255,255,0.15)] outline-none text-[14px] transition-all duration-300 ease placeholder:text-[#707070] focus:bg-[rgba(255,255,255,0.12)] focus:border-[#2b64ff] focus:shadow-[0_0_12px_rgba(43,100,255,0.2)]"
          />

          <button
            onClick={tab ==="free" ? handleSearchFree : handleSearchBuy}
            className="py-[12px] px-[24px] bg-[linear-gradient(135deg,#4b6cff,#2b64ff)] border-none text-[#fff] font-bold rounded-[10px] cursor-pointer text-[14px] transition-all duration-300 ease-in-out shadow-[0_4px_12px_rgba(43,100,255,0.25)] min-w-[120px] hover:-translate-y-[2px] hover:shadow-[0_6px_20px_rgba(43,100,255,0.35)] hover:brightness-110 active:translate-y-0"
          >
            Search
          </button>
        </div>

        {loading && <p className="text-center text-[#4b9fff] font-bold my-[20px]">Searching...</p>}

        {/* RESULTS */}
        {tab ==="free" && (
          <>
            <h3>Suggested Free Books:</h3>
            <div className="grid grid-cols-1 gap-[20px] mt-[20px] min-[900px]:grid-cols-2 min-[900px]:gap-[24px]">
              {freeBooks.length === 0 && !loading && (
                <p className="text-center text-[#707070] italic col-span-full">No results yet</p>
              )}
              {freeBooks.map((b, i) => (
                <div className="bg-[linear-gradient(135deg,#1f1f1f,#171717)] border border-[rgba(255,255,255,0.1)] rounded-[14px] p-[18px] flex gap-[16px] relative min-h-[240px] pb-[80px] shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-all duration-300 ease-in-out hover:border-[rgba(43,100,255,0.3)] hover:shadow-[0_8px_20px_rgba(43,100,255,0.15)] hover:-translate-y-[2px]" key={i}>
                  {b.cover ? (
                    <img src={b.cover} alt={b.title} className="w-[100px] h-[140px] object-cover rounded-[8px] shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
                  ) : (
                    <div className="w-[100px] h-[140px] bg-[linear-gradient(135deg,#2a2a2a,#1a1a1a)] rounded-[8px] flex items-center justify-center text-[#707070] text-[11px] text-center p-[8px] shrink-0 border border-[rgba(255,255,255,0.05)]">No cover</div>
                  )}

                  <div className="flex-1 flex flex-col">
                    <h3 className="m-0 text-[17px] font-bold text-[#fff] leading-[1.3]">{b.title}</h3>
                    <p className="text-[#a0a0a0] mt-[8px] mb-[4px] text-[14px] font-medium">by {b.author}</p>
                    <p className="text-[#808080] text-[13px] my-[4px]">Genre: {b.genre}</p>
                    <p className="text-[#808080] text-[13px] my-[4px]">Publisher: {b.publisher}</p>

                    {b.link ? (
                      <a
                        href={b.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#4b9fff] font-bold no-underline inline-block py-[8px] px-[12px] rounded-[6px] bg-[rgba(75,159,255,0.12)] cursor-pointer transition-all duration-300 ease border border-[rgba(75,159,255,0.2)] hover:bg-[rgba(75,159,255,0.25)] hover:border-[rgba(75,159,255,0.4)] hover:no-underline"
                      >
                        📖 Open Book
                      </a>
                    ) : (
                      <p className="text-[#606060] text-[12px] italic">No link</p>
                    )}

                    <div className="absolute bottom-[16px] left-[18px] right-[18px] flex justify-between items-center gap-[10px]">
                      {canAddBooks && (
                        <button
                          className="bg-[linear-gradient(135deg,#27ae60,#1f8a47)] text-white py-[10px] px-[16px] rounded-[8px] border-none cursor-pointer font-bold text-[13px] transition-all duration-300 ease-in-out shadow-[0_2px_8px_rgba(39,174,96,0.2)] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(39,174,96,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                          onClick={() => addToLibrary(b)}
                          disabled={addedBooks.has(b.title)}
                        >
                          {addedBooks.has(b.title) ?"✅ Added" :"➕ Add to Library"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab ==="buy" && (
          <>
            <h3>Buyable Books:</h3>

            <div className="grid grid-cols-1 gap-[20px] mt-[20px] min-[900px]:grid-cols-2 min-[900px]:gap-[24px]">
              {buyBooks.length === 0 && !loading && (
                <p className="text-center text-[#707070] italic col-span-full">No results yet</p>
              )}

              {buyBooks.map((b, i) => (
                <div className="bg-[linear-gradient(135deg,#1f1f1f,#171717)] border border-[rgba(255,255,255,0.1)] rounded-[14px] p-[18px] flex gap-[16px] relative min-h-[240px] pb-[80px] shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-all duration-300 ease-in-out hover:border-[rgba(43,100,255,0.3)] hover:shadow-[0_8px_20px_rgba(43,100,255,0.15)] hover:-translate-y-[2px]" key={i}>

                  {/* COVER */}
                  {b.cover ? (
                    <img src={b.cover} alt={b.title} className="w-[100px] h-[140px] object-cover rounded-[8px] shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
                  ) : (
                    <div className="w-[100px] h-[140px] bg-[linear-gradient(135deg,#2a2a2a,#1a1a1a)] rounded-[8px] flex items-center justify-center text-[#707070] text-[11px] text-center p-[8px] shrink-0 border border-[rgba(255,255,255,0.05)]">No cover</div>
                  )}

                  <div className="flex-1 flex flex-col">

                    {/* TITLE + AUTHOR */}
                    <h3 className="m-0 text-[17px] font-bold text-[#fff] leading-[1.3]">{b.title}</h3>
                    <p className="text-[#a0a0a0] mt-[8px] mb-[4px] text-[14px] font-medium">by {b.author}</p>

                    {/* META */}
                    <p className="text-[#808080] text-[13px] my-[4px]">Store: {b.store}</p>
                    <p className="text-[#808080] text-[13px] my-[4px]">
                      Price: {b.price && b.price !=="—" ? `$${b.price}` : b.price ||"—"}
                    </p>
                    {b.rating && (
                      <p className="text-[#808080] text-[13px] my-[4px]">Rating: {b.rating}</p>
                    )}
                    {b.genre && (
                      <p className="text-[#808080] text-[13px] my-[4px]">Genre: {b.genre}</p>
                    )}
                    {b.publisher && (
                      <p className="text-[#808080] text-[13px] my-[4px]">Publisher: {b.publisher}</p>
                    )}
                    {b.year && (
                      <p className="text-[#808080] text-[13px] my-[4px]">Year: {b.year}</p>
                    )}

                    {/* ACTIONS (BOTTOM BUTTONS) */}
                    <div className="absolute bottom-[16px] left-[18px] right-[18px] flex justify-between items-center gap-[10px]">

                      {/* BUY → Add to library first, then go to store */}
                      {canAddBooks && b.storeLink ? (
                        <button
                          className="bg-[linear-gradient(135deg,#2b64ff,#1e4bbf)] text-white py-[10px] px-[18px] rounded-[8px] no-underline font-bold cursor-pointer border-none inline-block transition-all duration-300 ease-in-out shadow-[0_2px_8px_rgba(43,100,255,0.2)] text-[13px] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(43,100,255,0.3)]"
                          onClick={() => addAndGoBuy(b)}
                        >
                          Buy {b.price ? `(${b.price})` :""}
                        </button>
                      ) : b.storeLink ? (
                        <a
                          href={b.storeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[linear-gradient(135deg,#2b64ff,#1e4bbf)] text-white py-[10px] px-[18px] rounded-[8px] no-underline font-bold cursor-pointer border-none inline-block transition-all duration-300 ease-in-out shadow-[0_2px_8px_rgba(43,100,255,0.2)] text-[13px] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(43,100,255,0.3)]"
                        >
                          Buy {b.price ? `(${b.price})` :""}
                        </a>
                      ) : (
                        <span className="text-[#606060] text-[12px] italic">No link</span>
                      )}

                      {/* ADD TO LIBRARY */}
                      {canAddBooks && (
                        <button
                          className="bg-[linear-gradient(135deg,#27ae60,#1f8a47)] text-white py-[10px] px-[16px] rounded-[8px] border-none cursor-pointer font-bold text-[13px] transition-all duration-300 ease-in-out shadow-[0_2px_8px_rgba(39,174,96,0.2)] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(39,174,96,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                          onClick={() => addToLibrary(b)}
                          disabled={addedBooks.has(b.title)}
                        >
                          {addedBooks.has(b.title) ?"✅ Added" :"+ Add"}
                        </button>
                      )}

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {/* raw response (collapse for debug) */}
        {rawResponse && (
          <details className="mt-[12px]">
            <summary>Raw AI response</summary>
            <pre className="whitespace-pre-wrap">{rawResponse}</pre>
          </details>
        )}
    </>
  );
};

export default AiBookFinder;
