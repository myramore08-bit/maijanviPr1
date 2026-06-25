const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middleWare/authMiddleware");

const {
  borrowBook,
  returnBook,
  getBorrowedBooks,
} = require("../controllers/borrowController");

router.post(
  "/borrow/:bookId",
  authMiddleware,
  borrowBook
);

router.post(
  "/return/:recordId",
  authMiddleware,
  returnBook
);

router.get(
  "/borrowed-books",
  authMiddleware,
  getBorrowedBooks
);

module.exports = router;