const Book = require('../models/Book');

// @desc    Get all saved books for logged-in user
// @route   GET /api/books
// @access  Private
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find({ userId: req.user.userId })
      .sort({ savedAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      books
    });
  } catch (error) {
    console.error('Get books error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching books'
    });
  }
};

// @desc    Save a book to library
// @route   POST /api/books
// @access  Private
exports.saveBook = async (req, res) => {
  try {
    const {
      googleBookId,
      title,
      subtitle,
      authors,
      description,
      thumbnail,
      googleBooksLink,
      publishedDate,
      pageCount,
      categories
    } = req.body;

    // Validation
    if (!googleBookId || !title) {
      return res.status(400).json({
        success: false,
        message: 'Google Book ID and title are required'
      });
    }

    // Check if book already saved
    const existingBook = await Book.findOne({
      userId: req.user.userId,
      googleBookId
    });

    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: 'Book already saved to your library'
      });
    }

    // Create book
    const book = await Book.create({
      userId: req.user.userId,
      googleBookId,
      title,
      subtitle: subtitle || '',
      authors: authors || [],
      description: description || '',
      thumbnail: thumbnail || '',
      googleBooksLink: googleBooksLink || '',
      publishedDate: publishedDate || '',
      pageCount: pageCount || 0,
      categories: categories || []
    });

    res.status(201).json({
      success: true,
      message: 'Book saved successfully',
      book
    });
  } catch (error) {
    console.error('Save book error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Book already saved to your library'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while saving book'
    });
  }
};

// @desc    Update book (review, status)
// @route   PUT /api/books/:id
// @access  Private
exports.updateBook = async (req, res) => {
  try {
    const { status, personalReview } = req.body;

    // Find book
    let book = await Book.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found in your library'
      });
    }

    // Update fields
    if (status) {
      if (!['Want to Read', 'Reading', 'Completed'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status value'
        });
      }
      book.status = status;
    }

    if (personalReview !== undefined) {
      book.personalReview = personalReview;
    }

    book.updatedAt = Date.now();
    await book.save();

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      book
    });
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating book'
    });
  }
};

// @desc    Delete book from library
// @route   DELETE /api/books/:id
// @access  Private
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found in your library'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book removed from library'
    });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting book'
    });
  }
};
