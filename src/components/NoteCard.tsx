// src/components/NoteCard.tsx
import React from 'react';
import type { Note } from './types';

interface NoteCardProps {
    note: Note;
    onDelete: (id: number) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
    return (
        <div className="note">
            <p>{note.content}</p>
            <button className="delete-btn" onClick={() => onDelete(note.id)}>✖</button>
        </div>
    );
};

export default NoteCard;