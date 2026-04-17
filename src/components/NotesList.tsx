// src/components/NotesList.tsx
import React from 'react';
import type { Note } from './types';
import NoteCard from './NoteCard';

interface NotesListProps {
    notes: Note[];
    onDelete: (id: number) => void;
}

const NotesList: React.FC<NotesListProps> = ({ notes, onDelete }) => {
    return (
        <div className="notes-container">
            {notes.map((note) => (
                <NoteCard key={note.id} note={note} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default NotesList;