import React, { useEffect, useState } from 'react';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/api';
import { useParams, useNavigate } from 'react-router-dom';
import { showFormattedDate } from '../utils';

function NoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      const { data } = await getNote(id);
      setNote(data);
      setLoading(false);
    };

    fetchNote();
  }, [id]);

  const onDeleteHandler = async () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      setLoading(true);
      await deleteNote(id);
      setLoading(false);
      navigate('/');
    }
  };

  const onArchiveHandler = async () => {
    setLoading(true);
    if (note.archived) {
      await unarchiveNote(id);
    } else {
      await archiveNote(id);
    }
    setLoading(false);
    navigate('/');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <p className="text-2xl text-red-500 font-bold">Catatan tidak ditemukan!</p>
      </div>
    );
  }

  return (
    <section className="note-detail container mx-auto p-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">{note.title}</h2>
        <p className="text-md text-gray-500 dark:text-gray-400 mb-6">{showFormattedDate(note.createdAt)}</p>
        <div className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-8">
          {note.body}
        </div>
        <div className="flex gap-4">
          <button
            onClick={onArchiveHandler}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-200 shadow-md"
          >
            {note.archived ? 'Pindahkan' : 'Arsipkan'}
          </button>
          <button
            onClick={onDeleteHandler}
            className="px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors duration-200 shadow-md"
          >
            Hapus
          </button>
        </div>
      </div>
    </section>
  );
}

export default NoteDetail;
