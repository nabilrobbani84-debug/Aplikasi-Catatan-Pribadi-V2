// src/pages/HomePage.jsx

import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/api'; 
import LocaleContext from '../contexts/LocaleContext';

function HomePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const { locale } = useContext(LocaleContext);

  useEffect(() => {
    fetchActiveNotes();
  }, []);

  const fetchActiveNotes = async () => {
    setLoading(true);
    const { data } = await getActiveNotes();
    setNotes(data || []);
    setLoading(false);
  };

  const onDeleteHandler = async (id) => {
    const { error } = await deleteNote(id);
    if (!error) {
      fetchActiveNotes();
    }
  };

  const onArchiveHandler = async (id) => {
    const { error } = await archiveNote(id);
    if (!error) {
      fetchActiveNotes();
    }
  };

  const onSearchHandler = (keyword) => {
    setKeyword(keyword);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="homepage">
      <h2 className="title">
        {locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}
      </h2>
      <SearchBar onSearch={onSearchHandler} />
      {filteredNotes.length > 0 ? (
        <NoteList notes={filteredNotes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
      ) : (
        <p className="empty-message">
          {locale === 'id' ? 'Tidak ada catatan aktif.' : 'No active notes.'}
        </p>
      )}
      <Link to="/notes/new" className="add-note-fab" aria-label="Add new note">
        +
      </Link>
    </div>
  );
}

export default HomePage;