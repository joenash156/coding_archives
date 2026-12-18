const { ObjectId } = require("bson");
const { getDb } = require("./database");

exports.getBooks = (req, res) => {
  const db = getDb();
  let books = [];

  db.collection("books")
    .find()
    .sort({
      author: 1,
    })
    .forEach((book) => {
      books.push(book);
    })
    .then(() => {
      res.status(200).json({
        success: true,
        count: books.length,
        message: "Books fetched successfully!",
        books,
      });
    })
    .catch(() => {
      res.status(500).json({
        success: false,
        error: "Error fetching books",
      });
    });
};

// get book by id
exports.getBookById = (req, res) => {
  db = getDb();
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    res.status(400).json({
      success: false,
      error: "Invalid id of book",
    });
  }

  db.collection("books")
    .findOne({
      _id: new ObjectId(id),
    })
    .then((book) => {
      if (!book) {
        res.status(500).json({
          success: false,
          message: `No book matches the id ${id}`,
        });
      } else {
        res.status(200).json({
          success: true,
          message: `Book with id ${id} is fetched successfully!`,
          book,
        });
      }
    })
    .catch(() => {
      res.status(500).json({
        success: false,
        error: "Error fetching book",
      });
    });
};

exports.createBook = (req, res) => {
  const db = getDb();
  const book = req.body;

  db.collection("books").insertOne(book).then((result) => {
    res.status(201).json({
      success: true,
      message: "Book inserted successfully✅",
      result
    })
  }).catch((err) => {
    res.status(500).json({
      success: false,
      error: "Error inserting book❌"
    })
  })

};
