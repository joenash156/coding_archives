const express = require("express");
const PORT = process.env.PORT || 3000;
const { connectToDb, getDb } = require("./database");
const booksRouter = require("./routes");

// initialize app & middleware
const app = express();

app.use(express.json())

// database connection

connectToDb((err) => {
  if (!err) {
    app.listen(PORT, () => {
      console.log(`The server is running✅ on http://localhost:${PORT}`);
    });
    getDb();
  }
});

// routes
app.use("/api", booksRouter);
