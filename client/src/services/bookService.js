import api from '../api/axios';
import axios from 'axios';

export const bookService = {
  // Search 
  searchBooks: async (query, startIndex = 0) => {
    try {
      const response = await axios.get(
        'https://www.googleapis.com/books/v1/volumes',
        {
          params: {
            q: query,
            startIndex,
            maxResults: 20,
            printType: 'books',
          },
        }
      );

      return response.data.items || [];
    } catch (error) {
      console.error('Error searching books:', error);
      return [];
    }
  },

  // Get 
  getMyBooks: async () => {
    const response = await api.get('/books');
    return response.data.books;
  },

  // Save 
  saveBook: async (bookData) => {
    const response = await api.post('/books', bookData);
    return response.data.book;
  },

  // Update 
  updateBook: async (bookId, updateData) => {
    const response = await api.put(`/books/${bookId}`, updateData);
    return response.data.book;
  },

  // Delete 
  deleteBook: async (bookId) => {
    await api.delete(`/books/${bookId}`);
  },
};
