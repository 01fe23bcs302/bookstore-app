const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./data.json";

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

/* ROOT */
app.get("/", (req, res) => {
  res.send("Backend running");
});

/* REGISTER */
app.post("/register", (req, res) => {
  const data = readData();
  data.users.push(req.body);
  writeData(data);
  res.send({ message: "Registered successfully" });
});

/* LOGIN */
app.post("/login", (req, res) => {
  const data = readData();
  const user = data.users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );
  res.send({ success: !!user });
});

/* ADD BOOK */
app.post("/addBook", (req, res) => {
  const data = readData();
  data.books.push(req.body);
  writeData(data);
  res.send({ message: "Book added" });
});

/* VIEW BOOKS */
app.get("/books", (req, res) => {
  const data = readData();
  res.send(data.books);
});

/* UPDATE BOOK */
app.put("/updateBook/:index", (req, res) => {
  const data = readData();
  data.books[req.params.index] = req.body;
  writeData(data);
  res.send({ message: "Book updated" });
});

/* DELETE BOOK */
app.delete("/deleteBook/:index", (req, res) => {
  const data = readData();
  data.books.splice(req.params.index, 1);
  writeData(data);
  res.send({ message: "Book deleted" });
});

/* CLEAR BOOKS */
app.delete("/clearBooks", (req, res) => {
  writeData({ users: readData().users, books: [] });
  res.send({ message: "All books cleared" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
