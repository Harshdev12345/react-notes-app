import React, { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(true);
  const [home, setHome] = useState(true);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes"));
    if (saved) setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(text, color) {
    setNotes([{ id: Date.now(), text, pinned: false, color, date: new Date() }, ...notes]);
  }

  function deleteNote(id) {
    setNotes(notes.filter(n => n.id !== id));
  }

  function togglePin(id) {
    setNotes(notes.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  }

  function editNote(id, newText) {
    setNotes(notes.map(n => n.id === id ? { ...n, text: newText } : n));
  }

  // 🔥 DRAG LOGIC HERE (correct place)
  function handleDrop(draggedId, targetId) {
    const updated = [...notes];

    const draggedIndex = updated.findIndex(n => n.id === draggedId);
    const targetIndex = updated.findIndex(n => n.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const [removed] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, removed);

    setNotes(updated);
  }

  const filtered = notes.filter(n =>
    n.text.toLowerCase().includes(search.toLowerCase())
  );

  const pinned = filtered.filter(n => n.pinned);
  const others = filtered.filter(n => !n.pinned);

  if (home) {
    return (
      <div className="landing">
        <h1>📝 Notes App</h1>
        <p>Simple. Clean. Powerful.</p>
        <button onClick={() => setHome(false)}>Enter App 🚀</button>
      </div>
    );
  }

  return (
    <div className={dark ? "dark" : "light"}>

      <Navbar dark={dark} setDark={setDark} />

      <div className="container">

        <SearchBar search={search} setSearch={setSearch} />

        <NoteForm addNote={addNote} />

        {pinned.length > 0 && (
          <>
            <h3>📌 Pinned Notes</h3>
            <NoteList
              notes={pinned}
              deleteNote={deleteNote}
              togglePin={togglePin}
              editNote={editNote}
              handleDrop={handleDrop}
            />
          </>
        )}

        <h3>All Notes</h3>
        <NoteList
          notes={others}
          deleteNote={deleteNote}
          togglePin={togglePin}
          editNote={editNote}
          handleDrop={handleDrop}
        />

      </div>
    </div>
  );
}

export default App;