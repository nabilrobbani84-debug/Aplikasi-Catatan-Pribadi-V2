// src/pages/AddPage.jsx

import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import NoteInput from '../components/NoteInput';
import { addNote } from '../utils/api';
import LocaleContext from '../contexts/LocaleContext';

function AddPage() {
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);

  const onAddNoteHandler = async (note) => {
    const { error } = await addNote(note);
    if (!error) {
      navigate('/');
    } else {
      alert('Gagal menambahkan catatan. Silakan coba lagi.');
    }
  };

  return (
    <div className="add-page">
      <h2 className="title">{locale === 'id' ? 'Tambah Catatan Baru' : 'Add New Note'}</h2>
      <NoteInput onAddNote={onAddNoteHandler} />
    </div>
  );
}

export default AddPage;