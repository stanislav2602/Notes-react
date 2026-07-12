import React, { useState } from 'react';

interface NotesFormProps {
  onAdd: (content: string) => void;
}

const NotesForm: React.FC<NotesFormProps> = ({ onAdd }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onAdd(content.trim());
      setContent('');
    }
  };

  return (
    <div className="notes-form-container">
      <label className="form-label">New Note</label>
      <form className="notes-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder=""
        />
        <button type="submit" disabled={!content.trim()}>
          ▶
        </button>
      </form>
    </div>
  );
};

export default NotesForm;