import React from 'react';

function ArchiveButton({ id, onArchive, archived }) {
  return (
    <button
      className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors duration-200 shadow-md"
      onClick={() => onArchive(id)}
    >
      {archived ? 'Pindahkan' : 'Arsipkan'}
    </button>
  );
}

export default ArchiveButton;
