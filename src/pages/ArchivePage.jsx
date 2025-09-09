import React, { useState, useEffect } from 'react';
import NoteList from '../components/NoteList';
import Loading from '../components/Loading';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/api';

function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      const { data } = await getArchivedNotes();
      setNotes(data);
      setLoading(false);
    };

    fetchNotes();
  }, []);

  const onDeleteHandler = async (id) => {
    setLoading(true);
    await deleteNote(id);
    const { data } = await getArchivedNotes();
    setNotes(data);
    setLoading(false);
  };

  const onUnarchiveHandler = async (id) => {
    setLoading(true);
    await unarchiveNote(id);
    const { data } = await getArchivedNotes();
    setNotes(data);
    setLoading(false);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 text-center">Catatan Terarsip</h2>
      <NoteList notes={notes} onDelete={onDeleteHandler} onArchive={onUnarchiveHandler} />
    </div>
  );
}

export default ArchivePage;
