// Open Library API (for novels and textbooks)
const OPEN_LIBRARY_API = 'https://openlibrary.org/search.json';

// MangaDex API (for manga/comics)
const MANGADEX_API = 'https://api.mangadex.org/manga';

export const searchOpenLibrary = async (query, limit = 10) => {
  try {
    const response = await fetch(`${OPEN_LIBRARY_API}?q=${encodeURIComponent(query)}&limit=${limit}`);
    const data = await response.json();
    
    return data.docs.map(book => ({
      id: `openlib-${book.key}`,
      title: book.title,
      description: book.subtitle || `${book.first_publish_year ? `First published in ${book.first_publish_year}` : 'No description available'}`,
      authorName: book.author_name?.[0] || 'Unknown Author',
      type: 'novel',
      coverImageUrl: book.cover_i 
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null,
      fileUrl: null,
      source: 'external',
      sourceName: 'Open Library'
    }));
  } catch (error) {
    console.error('OpenLibrary API error:', error);
    return [];
  }
};

export const searchMangaDex = async (query, limit = 10) => {
  try {
    const response = await fetch(`${MANGADEX_API}?title=${encodeURIComponent(query)}&limit=${limit}`);
    const data = await response.json();
    
    return data.data.map(manga => ({
      id: `mangadex-${manga.id}`,
      title: manga.attributes.title.en || Object.values(manga.attributes.title)[0] || 'Unknown Title',
      description: manga.attributes.description?.en || 'No description available',
      authorName: manga.attributes.authors?.[0] || 'Unknown Author',
      type: 'manga',
      coverImageUrl: manga.attributes.coverFileName 
        ? `https://uploads.mangadex.org/covers/${manga.id}/${manga.attributes.coverFileName}`
        : null,
      fileUrl: null,
      source: 'external',
      sourceName: 'MangaDex'
    }));
  } catch (error) {
    console.error('MangaDex API error:', error);
    return [];
  }
};

export const searchAllExternalApis = async (query) => {
  const [openLibraryResults, mangaDexResults] = await Promise.all([
    searchOpenLibrary(query, 5),
    searchMangaDex(query, 5)
  ]);
  
  return [...openLibraryResults, ...mangaDexResults];
};