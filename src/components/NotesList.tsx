import React from 'react';
import NoteCard from './NoteCard';

interface Note {
  id: number;
  content: string;
}

interface NotesListProps {
  notes: Note[];
  onDelete: (id: number) => void;
}

const NotesList: React.FC<NotesListProps> = ({ notes, onDelete }) => {
  if (notes.length === 0) {
    return <div className="empty-message">Нет заметок</div>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default NotesList;