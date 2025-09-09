// src/components/NoteInput.jsx

import React, { useState, useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';

function NoteInput({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { locale } = useContext(LocaleContext);

  const onTitleChangeHandler = (event) => {
    setTitle(event.target.value);
  };

  const onBodyChangeHandler = (event) => {
    setBody(event.target.value);
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    onAddNote({
      title,
      body,
    });
    setTitle('');
    setBody('');
  };

  return (
    <form className="note-input" onSubmit={onSubmitHandler}>
      <input
        type="text"
        className="note-input__title"
        placeholder={locale === 'id' ? 'Judul Catatan' : 'Note Title'}
        value={title}
        onChange={onTitleChangeHandler}
      />
      <textarea
        className="note-input__body"
        placeholder={locale === 'id' ? 'Tuliskan catatanmu...' : 'Write your notes here...'}
        value={body}
        onChange={onBodyChangeHandler}
      />
      <button type="submit">{locale === 'id' ? 'Tambah Catatan' : 'Add Note'}</button>
    </form>
  );
}

export default NoteInput;