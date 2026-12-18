const { MongoClient } = require("mongodb");

let dbConnection;

const dtb = {
  connectToDb: (clbFunc) => {
    MongoClient.connect("mongodb://localhost:27017/bookstore")
      .then((client) => {
        dbConnection = client.db();
        console.log("Connected to MongoDB successfully!🚀")
        return clbFunc();
      })
      .catch((err) => {
        console.log(`Connection Error: ${err}`);
        return clbFunc(err)
      });
  },
  getDb: () => {
    return dbConnection;
  },
};

module.exports = dtb;
