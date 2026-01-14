const express = require('express');
const router = express.Router();
const {
  getBooks,
  saveBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const auth = require('../middleware/auth');

// All routes are protected
router.use(auth);

router.route('/')
  .get(getBooks)
  .post(saveBook);

router.route('/:id')
  .put(updateBook)
  .delete(deleteBook);

module.exports = router;
