import React, { useState, useEffect } from 'react';
import NotesList from './components/NotesList';
import NotesForm from './components/NotesForm';
import './App.css';

interface Note {
  id: number;
  content: string;
}

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [error, setError] = useState<string>('');

  const API_URL = 'http://localhost:7070/notes';

  const fetchNotes = async () => {
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setNotes(data);
    } catch {
      setError('Failed to fetch');
    }
  };

  const addNote = async (content: string) => {
    setError('');
    try {
      const newNote = { id: 0, content };
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newNote),
      });
      if (!response.ok) throw new Error('Failed to add note');
      await fetchNotes();
    } catch {
      setError('Failed to fetch');
    }
  };

  const deleteNote = async (id: number) => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete note');
      await fetchNotes();
    } catch {
      setError('Failed to fetch');
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="app">
      <div className="header">
        <div className="header-left">
          <h1>Notes</h1>
          <button className="refresh-btn" onClick={fetchNotes} title="Обновить">
            ⟳
          </button>
        </div>
      </div>
      {error && <div className="error-message">{error}</div>}
      <NotesList notes={notes} onDelete={deleteNote} />
      <NotesForm onAdd={addNote} />
    </div>
  );
};

export default App;