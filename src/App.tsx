// src/App.tsx
import React, { useState, useEffect } from 'react';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import type  { Note } from './components/types';
import './App.css';

const API_URL = 'http://localhost:7070/notes';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Ошибка загрузки заметок');
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async (content: string) => {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content }),
      });
      fetchNotes(); // Обновляем список после добавления
    } catch (err) {
      setError(`Ошибка при добавлении заметки: ${(err as Error).message}`);
      console.error(err); 
    }
  };

  const handleDeleteNote = async (id: number) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchNotes(); // Обновляем список после удаления
    } catch (err) {
      setError(`Ошибка при удалении заметки: ${(err as Error).message}`);
      console.error(err); 
    }
  };

  return (
    <div className="main">
      <h1>Мои заметки</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}     

      <div>Записи</div> 
      <div>
        <button className = "refresh-btn" onClick={fetchNotes} disabled={loading}>
          {loading ? 'Загрузка...' : 'Обновить'}
        </button>
      </div>
      <br></br>
      <NotesList notes={notes} onDelete={handleDeleteNote} />

      <NotesForm onAdd={handleAddNote} />
    </div>
  );
};

export default App;