const Book = require("../model/Book");
const BorrowRecord = require("../model/borrowRecord");

// Borrow Book
const borrowBook = async (req, res) => {
  try {
    const { borrowerName } = req.body;
    const { bookId } = req.params;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({
        message: "Book not available",
      });
    }

    book.availableCopies -= 1;
    await book.save();

    const record = await BorrowRecord.create({
      bookId,
      borrowerName,
    });

    res.status(201).json({
      message: "Book borrowed successfully",
      record,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Return Book
const returnBook = async (req, res) => {
  try {
    const { recordId } = req.params;

    const record = await BorrowRecord.findById(recordId);

    if (!record) {
      return res.status(404).json({
        message: "Borrow record not found",
      });
    }

    if (record.status === "RETURNED") {
      return res.status(400).json({
        message: "Book already returned",
      });
    }

    const book = await Book.findById(record.bookId);

    book.availableCopies += 1;
    await book.save();

    record.status = "RETURNED";
    record.returnDate = new Date();

    await record.save();

    res.status(200).json({
      message: "Book returned successfully",
      record,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Borrowed Books
const getBorrowedBooks = async (req, res) => {
  try {
    const records = await BorrowRecord.find({
      status: "BORROWED",
    }).populate("bookId");

    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  borrowBook,
  returnBook,
  getBorrowedBooks,
};