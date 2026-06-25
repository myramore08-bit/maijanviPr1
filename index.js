const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const app = express();
app.use(express.json());

const bookRoutes = require("./routes/bookRoutes");
app.use("/api/books", bookRoutes);

const borrowRoutes = require("./routes/borrowRoutes");
app.use("/api/borrow", borrowRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB(process.env.MONGO_URL);

  app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
  });
};

startServer();
