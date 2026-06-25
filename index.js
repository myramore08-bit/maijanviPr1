const express = require("express");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const connectDB = require("./config/db");

const app = express();
app.use(express.json());

const userRoutes = require("./routes/usRoute");
app.use("/api/auth", userRoutes);

const categoryRoutes = require("./routes/categoryRoutes");
app.use("/api/categories", categoryRoutes);

const bookRoutes = require("./routes/bookRoutes");
app.use("/api/books", bookRoutes);

const borrowRoutes = require("./routes/borrowRoutes");
app.use("/api/borrows", borrowRoutes);


const PORT = process.env.PORT || 5000;
const mongoUrl = process.env.MONGO_URL || process.env.MONGODB_URL;

const startServer = async () => {
  try {
    await connectDB(mongoUrl);

    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start:", error.message);
    process.exit(1);
  }
};

startServer();
