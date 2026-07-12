import React from 'react';

interface Note {
  id: number;
  content: string;
}

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  return (
    <div className="note-card">
      <span className="note-content">{note.content}</span>
      <button className="delete-btn" onClick={() => onDelete(note.id)}>
        ✕
      </button>
    </div>
  );
};

export default NoteCard;