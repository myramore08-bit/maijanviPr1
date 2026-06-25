const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middleWare/authMiddleware");

const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

router.post("/", authMiddleware, createBook);

router.get("/", authMiddleware, getBooks);

router.get("/:id", authMiddleware, getBookById);

router.put("/:id", authMiddleware, updateBook);

router.delete("/:id", authMiddleware, deleteBook);

module.exports = router;