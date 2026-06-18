import axios from "axios";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch book cover from Open Library API
 * More reliable than Google Books - no rate limits, no API key needed
 */
export const fetchBookCover = async (title: string, author: string) => {
  try {
    // Add small delay to avoid overwhelming the API
    await delay(300);
    
    // Try Open Library API first - search by title and author
    const openLibraryUrl = `https://openlibrary.org/search.json?title=${encodeURIComponent(
      title
    )}&author=${encodeURIComponent(author)}&limit=1`;

    const response = await axios.get(openLibraryUrl);
    
    if (response.data.docs && response.data.docs.length > 0) {
      const book = response.data.docs[0];
      
      // Open Library returns cover_id, construct the image URL
      if (book.cover_i) {
        return `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
      }
    }
    
    // Fallback: Try searching by ISBN if available
    return null;
  } catch (err: any) {
    const status = err.response?.status;
    console.warn(`Open Library API warning (${status}):`, err.message);
    return null;
  }
};

