// src/components/NoteItemAction.jsx

import React from 'react';

function NoteItemAction({ id, archived, onDelete, onArchive, onUnarchive }) {
  return (
    <div className="note-item-actions">
      <button className="delete-button" onClick={() => onDelete(id)}>
        Hapus
      </button>
      {archived ? (
        <button className="unarchive-button" onClick={() => onUnarchive(id)}>
          Pulihkan
        </button>
      ) : (
        <button className="archive-button" onClick={() => onArchive(id)}>
          Arsipkan
        </button>
      )}
    </div>
  );
}

export default NoteItemAction;