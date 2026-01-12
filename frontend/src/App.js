import { useState } from "react";
import "./App.css";

const API = process.env.REACT_APP_API_URL;

function App() {
  const [page, setPage] = useState("login"); 
  // login | register | add | view

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [books, setBooks] = useState([]);
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  /* REGISTER */
  function register() {
    fetch(API + "/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    }).then(() => {
      alert("Registered successfully");
      setPage("login");
    });
  }

  /* LOGIN */
  function login() {
    fetch(API + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json())
      .then(d => {
        if (d.success) {
          setPage("add");
        } else {
          alert("Invalid login");
        }
      });
  }

  /* LOAD BOOKS */
  function loadBooks() {
    fetch(API + "/books")
      .then(res => res.json())
      .then(data => setBooks(data));
  }

  /* ADD / UPDATE BOOK */
  function saveBook() {
    if (!name || !author) {
      alert("Fill all fields");
      return;
    }

    if (editIndex === null) {
      fetch(API + "/addBook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, author })
      }).then(() => {
        alert("Book added successfully");
        setName("");
        setAuthor("");
      });
    } else {
      fetch(API + "/updateBook/" + editIndex, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, author })
      }).then(() => {
        alert("Book updated successfully");
        setEditIndex(null);
        setName("");
        setAuthor("");
        loadBooks();
      });
    }
  }

  /* DELETE BOOK */
  function deleteBook(i) {
    fetch(API + "/deleteBook/" + i, { method: "DELETE" })
      .then(loadBooks);
  }

  /* -------- UI PAGES -------- */

  if (page === "register") {
    return (
      <div className="container">
        <h2>Register</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={register}>Register</button>
        <div className="link" onClick={() => setPage("login")}>Go to Login</div>
      </div>
    );
  }

  if (page === "login") {
    return (
      <div className="container">
        <h2>Login</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
        <div className="link" onClick={() => setPage("register")}>New user? Register</div>
      </div>
    );
  }

  if (page === "add") {
  return (
    <div className="container">
      <h2>Add Book</h2>

      <input
        placeholder="Book name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />

      <button className="secondary" onClick={saveBook}>
        {editIndex === null ? "Add Book" : "Update Book"}
      </button>

      <button onClick={() => { loadBooks(); setPage("view"); }}>
        View Books
      </button>

      {/* ✅ BACK BUTTON */}
      <button
        className="danger"
        onClick={() => setPage("login")}
      >
        Back
      </button>
    </div>
  );
}


  /* VIEW BOOKS */
  return (
    <div className="container">
      <h2>Books</h2>

      {books.map((b, i) => (
        <div className="book" key={i}>
          <span>{b.name} - {b.author}</span>
          <div>
            <button
              onClick={() => {
                setEditIndex(i);
                setName(b.name);
                setAuthor(b.author);
                setPage("add");
              }}
            >
              Update
            </button>
            <button className="danger" onClick={() => deleteBook(i)}>
              Delete
            </button>
          </div>
        </div>
      ))}

      <button onClick={() => setPage("add")}>Back</button>
    </div>
  );
}

export default App;
