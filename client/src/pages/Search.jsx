import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookService } from '../services/bookService';
import Navbar from '../components/Navbar';
import BookCard from '../components/BookCard';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Search() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [savedBookIds, setSavedBookIds] = useState(new Set());

  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadSavedBooks();
    }
  }, [isAuthenticated]);

  const loadSavedBooks = async () => {
    try {
      const savedBooks = await bookService.getMyBooks();
      const ids = new Set(savedBooks.map((book) => book.googleBookId));
      setSavedBookIds(ids);
    } catch (error) {
      console.error('Error loading saved books:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);

    try {
      const results = await bookService.searchBooks(query);
      setBooks(results);

      if (results.length === 0) {
        toast.info('No books found. Try a different search term.');
      }
    } catch (error) {
      toast.error('Failed to search books. Please try again.');
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBook = async (book) => {
    if (!isAuthenticated) {
      toast.error('Please login to save books');
      return;
    }

    const { volumeInfo } = book;

    const bookData = {
      googleBookId: book.id,
      title: volumeInfo.title,
      subtitle: volumeInfo.subtitle,
      authors: volumeInfo.authors,
      description: volumeInfo.description,
      thumbnail:
        volumeInfo.imageLinks?.thumbnail ||
        volumeInfo.imageLinks?.smallThumbnail,
      googleBooksLink: volumeInfo.infoLink,
      publishedDate: volumeInfo.publishedDate,
      pageCount: volumeInfo.pageCount,
      categories: volumeInfo.categories,
    };

    try {
      await bookService.saveBook(bookData);
      setSavedBookIds((prev) => new Set([...prev, book.id]));
      toast.success('Book saved to your library!');
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Failed to save book'
      );
      console.error('Save error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Your Next Great Read
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Search millions of books and build your personal library
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search by title, author, or keyword..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={loading || !query.trim()}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  'Search'
                )}
              </Button>
            </div>
          </form>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
          </div>
        )}

        {!loading && hasSearched && (
          <>
            {books.length > 0 ? (
              <>
                <h2 className="text-2xl font-semibold mb-6">
                  Search Results ({books.length})
                </h2>

                <div className="grid gap-6">
                  {books.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onSave={handleSaveBook}
                      isSaved={savedBookIds.has(book.id)}
                      isAuthenticated={isAuthenticated}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-gray-500">
                No books found. Try a different search term.
              </div>
            )}
          </>
        )}

        {!hasSearched && !loading && (
          <div className="text-center py-12">
            <div className="inline-block p-6 bg-indigo-50 rounded-full mb-4">
              <SearchIcon className="w-16 h-16 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Start Your Book Search
            </h3>
            <p className="text-gray-600">
              Enter a book title, author, or keyword to begin exploring
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
