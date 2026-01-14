import { useState, useEffect } from 'react';
import { bookService } from '../services/bookService';
import Navbar from '../components/Navbar';
import SavedBookCard from '../components/SavedBookCard';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/ui/tabs';
import { Library, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function MyLibrary() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    setLoading(true);
    try {
      const myBooks = await bookService.getMyBooks();
      setBooks(myBooks);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Failed to load your library'
      );
      console.error('Load books error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBook = async (bookId, data) => {
    try {
      const updatedBook = await bookService.updateBook(bookId, data);
      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book._id === bookId ? updatedBook : book
        )
      );
      toast.success('Book updated successfully!');
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Failed to update book'
      );
      console.error('Update error:', error);
    }
  };

  const handleDeleteBook = async (bookId) => {
    try {
      await bookService.deleteBook(bookId);
      setBooks((prevBooks) =>
        prevBooks.filter((book) => book._id !== bookId)
      );
      toast.success('Book removed from library');
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Failed to delete book'
      );
      console.error('Delete error:', error);
    }
  };

  const filteredBooks =
    activeTab === 'all'
      ? books
      : books.filter((book) => book.status === activeTab);

  const getBookCount = (status) => {
    if (status === 'all') return books.length;
    return books.filter((book) => book.status === status).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Library className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              My Library
            </h1>
          </div>
          <p className="text-gray-600">
            Manage your saved books and track your reading progress
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
          </div>
        ) : books.length === 0 ? (
          /* Empty State */
          <div className="text-center py-12">
            <div className="inline-block p-6 bg-indigo-50 rounded-full mb-4">
              <Library className="w-16 h-16 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Your Library is Empty
            </h3>
            <p className="text-gray-600 mb-6">
              Start adding books from the search page to build your
              personal collection
            </p>
          </div>
        ) : (
          /* Books Display */
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value)}
          >
            <TabsList className="mb-6">
              <TabsTrigger value="all">
                All Books ({getBookCount('all')})
              </TabsTrigger>
              <TabsTrigger value="Want to Read">
                Want to Read ({getBookCount('Want to Read')})
              </TabsTrigger>
              <TabsTrigger value="Reading">
                Reading ({getBookCount('Reading')})
              </TabsTrigger>
              <TabsTrigger value="Completed">
                Completed ({getBookCount('Completed')})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {filteredBooks.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">
                    No books in this category yet.
                  </p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {filteredBooks.map((book) => (
                    <SavedBookCard
                      key={book._id}
                      book={book}
                      onUpdate={handleUpdateBook}
                      onDelete={handleDeleteBook}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
