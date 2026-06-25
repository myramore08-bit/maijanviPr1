const express = require("express");
const router = express.Router();

const {
  borrowBook,
  returnBook,
  getBorrowedBooks,
} = require("../controllers/borrowController");

router.post("/borrow/:bookId", borrowBook);

router.post("/return/:recordId", returnBook);

router.get("/borrowed-books", getBorrowedBooks);

module.exports = router;