const express = require("express");
const router = express.Router();
const controllers = require("./controllers")

router.get("/books", controllers.getBooks)
router.get("/books/:id", controllers.getBookById)

router.post("/insert_book", controllers.createBook)

module.exports = router