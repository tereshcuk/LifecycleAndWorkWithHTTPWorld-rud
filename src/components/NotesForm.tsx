// src/components/NotesForm.tsx
import React, { useState } from 'react';

interface NotesFormProps {
    onAdd: (content: string) => void;
}

const NotesForm: React.FC<NotesFormProps> = ({ onAdd }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (inputValue.trim() === '') return; // Валидация
        onAdd(inputValue);
        setInputValue('');
    };

    return (

        <form className="form-container" onSubmit={handleSubmit}>
            <label htmlFor="new-note-input">Новая запись</label>
            <textarea id="new-note-input" className="note"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Введите текст заметки"
            />
            <button type="submit">Добавить</button>
        </form>

    );
};

export default NotesForm;