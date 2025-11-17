import { useState } from "react";
import { login, signup, getNotes, createNote } from "./api";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  async function handleLogin() {
    const data = await login(username, password);

    if (data.access_token) {
      localStorage.setItem("token", data.access_token);
      setToken(data.access_token);
      loadNotes(data.access_token);
    } else {
      alert("Login failed. Check username and password.");
    }
  }

  async function handleSignup() {
    const data = await signup(username, password);

    if (data.message) {
      alert("Signup successful! You can now log in.");
    } else {
      alert("Signup failed.");
    }
  }

  async function loadNotes(tok) {
    const data = await getNotes(tok || token);

    if (Array.isArray(data)) {
      setNotes(data);
    } else {
      console.error("Failed to load notes:", data);
    }
  }

  async function handleCreateNote() {
    if (!newNote.trim()) return;

    await createNote(token, newNote);
    setNewNote("");
    loadNotes();
  }

  // If not logged in: show login/signup form
  if (!token) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Login / Signup</h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>Login</button>
        <button onClick={handleSignup} style={{ marginLeft: 10 }}>
          Signup
        </button>
      </div>
    );
  }

  // If logged in: show notes dashboard
  return (
    <div style={{ padding: 20 }}>
      <h1>Your Notes</h1>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          setToken(null);
          setNotes([]);
        }}
      >
        Logout
      </button>

      <br /><br />

      <input
        placeholder="New note"
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
      />
      <button onClick={handleCreateNote} style={{ marginLeft: 10 }}>
        Add
      </button>

      <h2>Notes:</h2>
      <ul>
        {notes.map((n, idx) => (
          <li key={idx}>{n.text || JSON.stringify(n)}</li>
        ))}
      </ul>

      <button onClick={() => loadNotes()} style={{ marginTop: 10 }}>
        Refresh Notes
      </button>
    </div>
  );
}

export default App;
